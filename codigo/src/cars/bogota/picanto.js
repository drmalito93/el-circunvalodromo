import * as T from 'three'
import {DecalGeometry} from 'three/examples/jsm/geometries/DecalGeometry.js'
import {group,mesh,block,batch,tube,canvasMap} from '../dacia1300/cabParts.js'
import {common,cloth,column,furnish} from './interior.js'
import {finishes,weave,pad,beam,hood,ventSlats,knob} from './upholstery.js'

// The Grand Eko Taxi: cabin, steering wheel, clocks, roof sign and lettering
// for the shell that tools/carros/picanto_taxi.py leaves. The company on the
// doors is invented. The private GT-Line shares the cabin, dressed in leather.
const company=['TAXIS LA','CIRCUNVALAR']
const drawn=(w,h,draw)=>typeof document==='undefined'?null:canvasMap(w,h,draw)
const narrow='"Liberation Sans Narrow","Arial Narrow",Arial,sans-serif'
// Fit a line of text to a box, so every system font gives one size.
function fit(c,text,x,y,wide,tall,face=`bold 100px ${narrow}`){
  c.save();c.font=face;c.textAlign='left';c.textBaseline='alphabetic'
  const m=c.measureText(text),up=m.actualBoundingBoxAscent
  c.translate(x-wide/2,y-tall/2)
  c.scale(wide/(m.actualBoundingBoxLeft+m.actualBoundingBoxRight),tall/(up+m.actualBoundingBoxDescent))
  c.fillText(text,m.actualBoundingBoxLeft,up)
  c.restore()
}
function mark(c,x,y,w,h){
  // The maker's joined letters.
  c.save();c.translate(x-w/2,y+h/2);c.scale(w/10,-h/2.4)
  c.beginPath()
  for(const [first,...rest] of [[[0,0],[0,2.3]],[[0,.4],[4.5,2.2],[5,2.2],[5,0]],[[2.6,1.4],[4,0]],[[5,.2],[9.4,2.2],[10,2.2],[10,0]]]){
    c.moveTo(...first)
    for(const p of rest)c.lineTo(...p)
  }
  c.restore();c.lineWidth=h*.2;c.lineJoin='miter';c.stroke()
}

/** Three spokes, a round air bag cover and keys for the radio. */
export function picantoWheel(o,sport=false){
  const make=(name,color,roughness,extra)=>new T.MeshStandardMaterial({name:'Car wheel '+name,color,roughness,...extra})
  const skin=make('rim',0x1a1b1d,.58),cover=make('hub',0x212226,.68),trim=make('trim',0x8f9398,.36,{metalness:.6}),key=make('keys',0x0f1012,.5)
  const part=group(o)
  if(sport){
    // Leather, flat at the bottom, with the seam in red along the inside.
    const ring=(r,flat)=>new T.CatmullRomCurve3(Array.from({length:72},(_,i)=>{
      const a=i/36*Math.PI,x=r*Math.cos(a),y=r*Math.sin(a)
      // The bottom bends into the flat instead of meeting it at a corner.
      return new T.Vector3(x,y>-flat+.03?y:-flat+.03*Math.exp((y+flat-.03)/.03),0)
    }),true)
    mesh(part,new T.TubeGeometry(ring(.1745,.152),120,.0155,14,true),skin)
    mesh(part,new T.TubeGeometry(ring(.1605,.138),120,.0014,6,true),new T.MeshStandardMaterial({name:'Car wheel seam',color:0xb3121c,roughness:.6}),0,0,.0085)
  }else mesh(part,new T.TorusGeometry(.1745,.0155,14,72),skin)
  // Thicker where the thumbs rest.
  if(!sport)for(const s of [-1,1])mesh(part,new T.TorusGeometry(.1735,.0178,12,12,.5),skin,0,0,0,0,0,s>0?.02:Math.PI-.52)
  pad(part,cover,[.155,.13,.05],{r:.024,crown:.006},0,-.008,-.022)
  mesh(part,new T.CylinderGeometry(.058,.066,.03,40),cover,0,-.004,-.002,Math.PI/2).scale.set(1.12,1,1)
  for(const s of [-1,1]){
    pad(part,cover,[.105,.05,.022],{r:.0095,crown:0},s*.118,.012,-.012,0,0,s*.06)
    block(part,trim,.052,.033,.004,s*.104,.012,.0005,.0015,0,0,s*.06)
    for(const [x,y] of [[-.013,.007],[.013,.007],[-.013,-.007],[.013,-.007]])block(part,key,.02,.011,.004,s*.104+x,.012+y,.0025,.0012,0,0,s*.06)
    pad(part,cover,[.034,.115,.018],{r:.008,crown:0},s*.036,-.116,-.012,0,0,s*.16)
    block(part,trim,.011,.082,.004,s*.037,-.112,-.0015,.0015,0,0,s*.16)
  }
  const face=drawn(256,96,(c,w,h)=>{c.clearRect(0,0,w,h);c.strokeStyle='#c9ccd0';mark(c,w/2,h/2,w*.8,h*.5)})
  mesh(part,new T.PlaneGeometry(.06,.0225),new T.MeshStandardMaterial({name:'Car wheel mark',map:face,transparent:true,depthWrite:false,roughness:.3,metalness:.4}),0,-.004,.0146)
  mesh(part,new T.CylinderGeometry(.034,.042,.12,24),cover,0,0,-.09,Math.PI/2)
  batch(part)
  for(const q of part.children)q.castShadow=q.receiveShadow=true
  return o
}

/** Two round clocks and a small display with the odometer between them. */
export function picantoDials({width,height,top,trip='184 220 km',dials:[rev,speed]},redline){
  const px=1536/width
  return drawn(1536,Math.round(height*px),(c,w,h)=>{
    c.fillStyle='#090a0c';c.fillRect(0,0,w,h)
    c.textAlign='center';c.textBaseline='middle'
    const dial=([x,y,radius],count,small,label,unit,hot)=>{
      const R=radius*px,angle=t=>(-.75+1.5*t)*Math.PI
      c.save();c.translate(w/2+x*px,h/2-y*px)
      c.strokeStyle='#5d6166';c.lineWidth=R*.045;c.beginPath();c.arc(0,0,R*1.07,0,7);c.stroke()
      if(hot<1){c.strokeStyle='#d4361c';c.lineWidth=R*.07;c.beginPath();c.arc(0,0,R*.95,angle(hot)-Math.PI/2,angle(1)-Math.PI/2);c.stroke()}
      for(let i=0;i<=count*small;i++){
        const a=angle(i/count/small),big=i%small===0,wide=R*(big?.034:.015)
        c.save();c.rotate(a);c.fillStyle='#f3f3f0';c.fillRect(-wide/2,-R,wide,R*(big?.14:.075));c.restore()
        if(!big)continue
        c.fillStyle='#f3f3f0';c.font=`${R*(count>8?.165:.21)}px Arial, sans-serif`
        c.fillText(label(i/small),Math.sin(a)*R*.7,-Math.cos(a)*R*.7)
      }
      c.fillStyle='#a9acb0';c.font=`${R*.125}px Arial, sans-serif`;c.fillText(unit,0,R*.42)
      c.restore()
    }
    dial(rev,8,4,i=>i,'x1000 r/min',redline/8000)
    dial(speed,top/20,2,i=>i*20,'km/h',1)
    c.fillStyle='#0f1c2a';c.fillRect(w*.41,h*.2,w*.18,h*.62)
    c.fillStyle='#dfe9f2';c.font=`${h*.085}px Arial, sans-serif`
    c.fillText('09:07',w/2,h*.29);c.fillText('ODO',w/2,h*.45);c.font=`bold ${h*.095}px Arial, sans-serif`;c.fillText(trip,w/2,h*.56,w*.165)
    for(let i=0;i<8;i++){c.globalAlpha=i<5?1:.2;c.fillRect(w*.43+i*w*.0178,h*.7,w*.013,h*.055)}
    c.globalAlpha=1
    ;['#1b7a3a','#8a5a10','#8a1c14','#1c4f97'].forEach((tone,i)=>{c.fillStyle=tone;c.beginPath();c.arc(w*(.44+.04*i),h*.9,h*.022,0,7);c.fill()})
  })
}

// Things that light up on their own: the screen, the meter and the roof sign.
const lit=(name,map,glow)=>new T.MeshStandardMaterial({name:'Car '+name,map,emissive:0xffffff,emissiveMap:map,emissiveIntensity:glow,roughness:.35})
const screenFace=()=>drawn(1024,600,(c,w,h)=>{
  c.fillStyle='#101318';c.fillRect(0,0,w,h)
  // A map of the avenue under the hills, and the time.
  c.fillStyle='#1d3324';c.beginPath();c.moveTo(w*.7,0);c.bezierCurveTo(w*.56,h*.4,w*.72,h*.6,w*.6,h);c.lineTo(w,h);c.lineTo(w,0);c.fill()
  c.strokeStyle='#3a414b';c.lineWidth=5
  for(let i=0;i<9;i++){c.beginPath();c.moveTo(0,40+i*70);c.lineTo(w*.62,10+i*74);c.stroke()}
  for(let i=0;i<6;i++){c.beginPath();c.moveTo(60+i*100,0);c.lineTo(20+i*100,h);c.stroke()}
  c.strokeStyle='#3f8cff';c.lineWidth=17;c.lineJoin='round';c.beginPath();c.moveTo(w*.69,0);c.bezierCurveTo(w*.55,h*.4,w*.71,h*.6,w*.585,h);c.stroke()
  c.fillStyle='#ffffff';c.beginPath();c.moveTo(w*.632,h*.54);c.lineTo(w*.662,h*.66);c.lineTo(w*.632,h*.63);c.lineTo(w*.602,h*.66);c.fill()
  c.fillStyle='#0b0d10e6';c.fillRect(0,0,w,h*.13)
  c.fillStyle='#ffffff';c.font='bold 46px Arial, sans-serif';c.textAlign='left';c.textBaseline='middle'
  c.fillText('9:07',30,h*.068);c.fillText('Av. Circunvalar',w*.36,h*.068)
})
const meterFace=()=>drawn(512,192,(c,w,h)=>{
  c.fillStyle='#120404';c.fillRect(0,0,w,h)
  c.fillStyle='#ff3a22';c.font='bold 120px "Courier New", monospace';c.textAlign='center';c.textBaseline='middle'
  c.fillText('0028',w/2,h*.44);c.font='bold 30px Arial, sans-serif';c.fillText('UNIDADES',w/2,h*.87)
})

function cabin(groups,gt=false){
  const m=finishes({...common(),
    dash:{color:0x222326,roughness:.8},vinyl:{color:0x26272b,roughness:.82},bezel:{color:0x9a9da1,roughness:.36,metalness:.55},
    cloth:cloth(weave('#2b2d31',[['#41454c',700,3],['#1d1e21',600,3]]),0x2b2d31),carpet:cloth(weave('#18191b',[['#27282b',500,2]]),0x18191b),roof:{color:0xa8a69e,roughness:.95},
    // GT-Line: two tones of leather with red piping, and aluminium pedals.
    ...(gt&&{cloth:{color:0x33353a,roughness:.5},hide:{color:0x17181a,roughness:.46},piping:{color:0xb3121c,roughness:.5},rubber:{color:0xb4b7bb,roughness:.34,metalness:.75}})})
  furnish(groups,{half:.665,wheel:[-.325,.905,-.365],belt:.955,rearRise:.07,front:-.95,door:[-.80,.21],rear:1.14,lever:[0,.66,-.2],
    seat:{x:.33,z:-.05,y:.52,wide:.5,back:.58,lean:.24,bolster:.03,cross:5,rest:true,...(gt&&{side:m.hide})},bench:{y:.56,z:.80,wide:1.16},shelf:[1.0,1.36,.42],shelfHalf:.6,post:[.6,1.26,.25],
    visor:{x:.272,y:1.357,z:-.308,wide:.265,tilt:-.22},card:{strip:false,winder:false}},m,o=>{
    beam(o,m.dash,[[-1.08,.80],[-1.07,.975,.02],[-.86,1.0,.06],[-.62,.992,.05],[-.545,.955,.03],[-.56,.875,.02],[-.535,.845,.02],[-.545,.72,.03],[-.60,.66,.03],[-.74,.64]],-.67,.67,{bow:.05,ends:false,tuck:[-.74,-1.08]})
    hood(o,m.dash,{x:-.325,y:.975,z:-.50,width:.30,height:.118,wall:.014,depth:.18,tilt:-.14,rake:.05,round:.55,below:.95})
    // Pale strip in front of the passenger, and the glove box.
    pad(o,m.bezel,[.40,.012,.02],{r:.005,crown:0},.385,.868,-.545)
    pad(o,m.vinyl,[.41,.13,.03],{r:.012,crown:0},.385,.775,-.533,.05)
    block(o,m.black,.075,.018,.006,.385,.82,-.514,.004,.05)
    for(const s of [-1,1]){
      block(o,m.bezel,.105,.086,.02,s*.592,.915,-.553,.012,-.1)
      ventSlats(o,m.black,m.black,s*.592,.915,-.537,.084,.066,-.1,5)
    }
    // Middle: the screen stands on the dash, over vents and three knobs.
    pad(o,m.dash,[.27,.34,.14],{r:.035,crown:0},0,.80,-.57,-.1)
    for(const s of [-1,1])ventSlats(o,m.black,m.black,s*.066,.893,-.486,.108,.046,-.1,4)
    pad(o,m.black,[.232,.142,.022],{r:.008,crown:0},0,1.0,-.515,-.12)
    mesh(o,new T.PlaneGeometry(.202,.118),lit('screen',screenFace(),.55),0,1.0014,-.5027,-.12)
    block(o,m.black,.236,.07,.012,0,.80,-.4905,.006,-.1)
    for(let i=-1;i<2;i++){
      mesh(o,new T.TorusGeometry(.0235,.0022,8,32),m.bezel,i*.074,.80,-.4835,-.1)
      knob(o,m.dash,m.clear,i*.074,.80,-.4845,.021,.017,-.1)
    }
    block(o,m.black,.2,.045,.03,0,.728,-.487,.006,-.1)
    for(const x of [-.05,.05])block(o,m.bezel,.016,.007,.004,x,.735,-.469,.001,-.1)
    if(gt)for(const s of [-1,1]){
      // Around the cushion and the back rest, in the frame of each seat.
      const chair=group(o,s*.33,.52,-.05),back=group(chair,0,.045,.235,.24)
      for(const k of [-1,1]){
        tube(chair,m.piping,.0032,[[k*.158,.098,-.20],[k*.160,.078,.0],[k*.158,.058,.19]],12,6)
        tube(back,m.piping,.0032,[[k*.150,.06,-.064],[k*.152,.29,-.070],[k*.150,.52,-.064]],12,6)
      }
    }
    // The meter, on the dash to the right of the screen.
    if(!gt)block(o,m.black,.115,.05,.045,.205,1.012,-.60,.006,-.1,-.25)
    if(!gt)mesh(o,new T.PlaneGeometry(.098,.037),lit('meter',meterFace(),.8),.1994,1.0145,-.5768,-.1,-.25)
    // Holder of the lever between the seats.
    pad(o,m.dash,[.19,.07,.5],{r:.025,crown:0},0,.575,-.27)
    column(o,m,-.325,.905,-.365)
  })
}

/** Signs on the paint: they follow its curves and its dents. */
function signs(groups,entry){
  const paint=groups.carroceria.children.filter(o=>o.material.name==='Car pintura')
  const onto=(map,[x,y,z],turn,size)=>{
    const m=new T.MeshStandardMaterial({name:'Car sign',map,transparent:true,depthWrite:false,roughness:.4,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3})
    for(const panel of paint){
      const g=new DecalGeometry(panel,new T.Vector3(x,y,z),turn,new T.Vector3(...size))
      if(!g.attributes.position.count)continue
      const o=new T.Mesh(g,m)
      o.name='carroceria sign'
      o.receiveShadow=true
      groups.carroceria.add(o)
    }
  }
  const number=entry.registration.replace(' ','')
  const side=drawn(1024,460,(c,w,h)=>{
    c.fillStyle='#f4f4f0';c.beginPath();c.roundRect(8,8,w-16,h-16,36);c.fill()
    c.strokeStyle='#111';c.lineWidth=16;c.beginPath();c.roundRect(24,24,w-48,h-48,26);c.stroke()
    c.fillStyle='#111';fit(c,number,w/2,h*.42,w*.84,h*.46);fit(c,'BOGOTA D.C.',w/2,h*.79,w*.42,h*.11)
  })
  const door=drawn(1024,560,(c,w,h)=>{
    c.clearRect(0,0,w,h)
    c.fillStyle='#111';c.beginPath();c.roundRect(20,10,w-40,h*.62,40);c.fill()
    c.fillStyle='#ffc60a';fit(c,company[0],w/2,h*.175,w*.44,h*.15);fit(c,company[1],w/2,h*.42,w*.82,h*.21)
    c.fillStyle='#111';fit(c,'SERVICIO PÚBLICO',w/2,h*.81,w*.9,h*.19)
  })
  const roof=drawn(1024,300,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#111';fit(c,number,w/2,h/2,w*.94,h*.8)})
  for(const s of [-1,1]){
    const turn=new T.Euler(0,s*Math.PI/2,0)
    onto(door,[s*.79,.66,-.37],turn,[.46,.2516,.3])
    onto(side,[s*.79,.67,.47],turn,[.40,.1797,.3])
  }
  onto(roof,[0,1.48,.62],new T.Euler(-Math.PI/2,0,0),[.78,.2285,.3])
}

/** The lit box on the roof, on a dark foot. */
function sign(groups){
  const o=group(groups.carroceria)
  const foot=new T.MeshStandardMaterial({name:'Car sign foot',color:0x151517,roughness:.7}),shell=new T.MeshStandardMaterial({name:'Car sign box',color:0xf6f2e2,roughness:.4,emissive:0xfff0c0,emissiveIntensity:.25})
  const [y,z]=[1.476,.02]
  block(o,foot,.36,.02,.13,0,y+.002,z,.006)
  // Narrower at the top, like a loaf.
  const g=new T.BoxGeometry(.33,.1,.11,1,1,1),p=g.attributes.position
  for(let i=0;i<p.count;i++)if(p.getY(i)>0)p.setXYZ(i,p.getX(i)*.93,p.getY(i),p.getZ(i)*.55)
  g.computeVertexNormals()
  mesh(o,g,shell,0,y+.062,z)
  const face=lit('sign lamp',drawn(768,220,(c,w,h)=>{c.fillStyle='#f6f2e2';c.fillRect(0,0,w,h);c.fillStyle='#111';fit(c,'TAXI',w/2,h/2,w*.62,h*.74)}),.35)
  for(const s of [-1,1])mesh(o,new T.PlaneGeometry(.29,.083),face,0,y+.062,z+s*.0428,-.243,s<0?Math.PI:0).rotation.order='YXZ'
  batch(o)
  for(const part of [...o.children]){
    part.castShadow=true
    groups.carroceria.add(part)
  }
  groups.carroceria.remove(o)
}

/** The private car: the same cabin without the taximeter, and no signs. */
export const picantoGT=groups=>cabin(groups,true)
export function picantoTaxi(groups,make,entry){
  cabin(groups)
  signs(groups,entry)
  sign(groups)
}
