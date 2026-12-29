import * as T from 'three'
import {group,mesh,block,tube,canvasMap,seeded} from '../dacia1300/cabParts.js'

// The Dodge Dart, both versions from one file. The pieces come sorted by tone
// from tools/carros/reglas.py. Here they get their cloth, their grain and, in
// the Special Edition, the vinyl top, the velour and the wooden dash.
const tones={vinyl:0xf0eee8,seats:0x967652,doors:0x927450,dash:0x342c26,face:0x22201f,panel:0x181819,roof:0xcec4ae,carpet:0x463628,mats:0x181716,bright:0xc6c8cb}

const drawn={}
function texture(name,size,draw){
  if(typeof document==='undefined')return null
  if(!drawn[name]){
    const map=drawn[name]=canvasMap(size,size,(c,w,h)=>draw(c,w,h,seeded(1979)))
    map.wrapS=map.wrapT=T.RepeatWrapping
    map.anisotropy=8
  }
  return drawn[name]
}
// Pebbled hide in soft greys, for vinyl on the roof and on the seats.
const hide=()=>texture('hide',256,(c,w,h,random)=>{
  c.fillStyle='#ececec';c.fillRect(0,0,w,h)
  for(let i=0;i<2600;i++){
    const x=random()*w,y=random()*h,r=1.6+random()*2.6
    for(const dx of [0,-w,w])for(const dy of [0,-h,h]){
      if(x+dx<-6||x+dx>w+6||y+dy<-6||y+dy>h+6)continue
      c.fillStyle='rgba(70,70,70,.07)';c.beginPath();c.ellipse(x+dx+.7,y+dy+.9,r,r*.75,random()*3,0,7);c.fill()
      c.fillStyle='rgba(255,255,255,.16)';c.beginPath();c.ellipse(x+dx,y+dy,r*.75,r*.55,random()*3,0,7);c.fill()
    }
  }
})
// Short pile, brushed one way and the other.
const pile=()=>texture('pile',256,(c,w,h,random)=>{
  c.fillStyle='#d6d6d6';c.fillRect(0,0,w,h)
  for(let i=0;i<46;i++){
    const x=random()*w,y=random()*h,r=22+random()*46,light=random()>.5
    for(const dx of [0,-w,w])for(const dy of [0,-h,h]){
      const g=c.createRadialGradient(x+dx,y+dy,0,x+dx,y+dy,r)
      g.addColorStop(0,light?'rgba(255,255,255,.12)':'rgba(40,40,40,.06)');g.addColorStop(1,light?'rgba(255,255,255,0)':'rgba(40,40,40,0)')
      c.fillStyle=g;c.fillRect(0,0,w,h)
    }
  }
  for(let i=0;i<9000;i++){
    c.fillStyle=random()>.5?'rgba(255,255,255,.12)':'rgba(0,0,0,.08)'
    c.fillRect(Math.floor(random()*w),Math.floor(random()*h),1,2)
  }
})
// Printed walnut: fine long grain with darker figures through it.
export const walnut=()=>texture('walnut',512,(c,w,h,random)=>{
  c.fillStyle='#5d3a22';c.fillRect(0,0,w,h)
  for(let i=0;i<620;i++){
    const y=random()*h,wave=1+random()*3.5,turns=1+Math.floor(random()*2),shift=random()*7,figure=random()<.07
    c.strokeStyle=figure?`rgba(28,13,6,${.3+random()*.3})`:random()<.55?`rgba(34,17,8,${.08+random()*.2})`:`rgba(158,106,64,${.05+random()*.16})`
    c.lineWidth=figure?2+random()*3:.5+random()*1.2
    c.beginPath()
    for(let x=0;x<=w;x+=16)c.lineTo(x,y+wave*Math.sin(x/w*2*Math.PI*turns+shift))
    c.stroke()
  }
})
// The bench of the Slant Six: striped cloth in two broad inserts, with vinyl
// around them and down the middle. One drawing covers the width of the car.
const bench=()=>texture('bench',1024,(c,w,h,random)=>{
  c.fillStyle='#ececec';c.fillRect(0,0,w,h)
  for(const side of [0,1]){
    const from=side?.545:.085,x0=from*w,wide=.37*w
    c.fillStyle='#6d6f72';c.fillRect(x0,0,wide,h)
    for(let i=0;i<10;i++){c.fillStyle='#1d1d1f';c.fillRect(x0+wide*(i+.25)/10,0,wide*.05,h)}
    for(let i=0;i<26000;i++){
      c.fillStyle=random()>.5?'rgba(255,255,255,.1)':'rgba(0,0,0,.14)'
      c.fillRect(x0+random()*wide,random()*h,2,2)
    }
    c.fillStyle='rgba(20,20,20,.6)';c.fillRect(x0-3,0,3,h);c.fillRect(x0+wide,0,3,h)
  }
})

// Lay a drawing over a piece from its flattest side, `scale` repeats a metre.
function flatten(o,scale){
  const g=o.geometry,p=g.attributes.position,n=g.attributes.normal,uv=new Float32Array(p.count*2)
  for(let i=0;i<p.count;i++){
    const x=Math.abs(n.getX(i)),y=Math.abs(n.getY(i)),z=Math.abs(n.getZ(i))
    uv[i*2]=(x>y&&x>z?p.getZ(i):p.getX(i))*scale
    uv[i*2+1]=(y>=x&&y>=z?p.getZ(i):p.getY(i))*scale
  }
  g.setAttribute('uv',new T.BufferAttribute(uv,2))
}
// The same over the width of a seat. Its ends stay plain.
function across(o){
  const g=o.geometry,p=g.attributes.position,n=g.attributes.normal,uv=new Float32Array(p.count*2)
  for(let i=0;i<p.count;i++){
    const end=Math.abs(n.getX(i))>.72
    uv[i*2]=end?.02:.5+p.getX(i)/1.5
    uv[i*2+1]=Math.abs(n.getY(i))>.7?p.getZ(i):p.getY(i)
  }
  g.setAttribute('uv',new T.BufferAttribute(uv,2))
}

// From the axes of the source model, where the dash was measured, to ours.
const scale=5.11/5.626,place=(x,y,z)=>[x*scale,(y+.76)*scale-.035,(z+.2)*scale]
// The black faces of the instrument panel, each with a bright line around it.
export function pods(o,chrome){
  const face=(w,h,at,yaw,pitch,draw)=>{
    const px=3000
    const map=typeof document==='undefined'?null:canvasMap(Math.round(w*px),Math.round(h*px),(c,W,H)=>{
      c.fillStyle='#101011';c.fillRect(0,0,W,H)
      c.strokeStyle='#c9ccce';c.lineWidth=5;c.beginPath();c.roundRect(9,9,W-18,H-18,16);c.stroke()
      c.fillStyle=c.strokeStyle='#d8d6cc';c.textAlign='center';c.textBaseline='middle'
      draw?.(c,W,H)
    })
    const plate=mesh(o,new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({name:'Car pod',map,roughness:.5}),...place(...at))
    plate.rotation.set(pitch,yaw,0,'YXZ')
    plate.name='interior pod'
    return plate
  }
  const label=(c,text,x,y,size=20)=>{c.font=`bold ${size}px Arial, sans-serif`;c.fillText(text,x,y)}
  face(.186,.076,[-.6605,.2595,-.924],.02,.03)
  face(.186,.087,[-.6605,.127,-.9465],.02,.12,(c,W,H)=>{
    label(c,'LIGHTS',W*.19,H*.2);label(c,'WIPE',W*.55,H*.2);label(c,'WASH',W*.8,H*.2)
    c.lineWidth=3;c.strokeRect(W*.46,H*.32,W*.44,H*.38)
    label(c,'OFF',W*.52,H*.82,15);label(c,'LO',W*.67,H*.82,15);label(c,'HI',W*.82,H*.82,15)
  })
  // Heater and vent above, radio below. This half turns toward the driver.
  face(.222,.077,[-.15,.264,-.886],-.17,.04,(c,W,H)=>{
    label(c,'COOL',W*.12,H*.17,15);label(c,'HEAT',W*.5,H*.17,15);label(c,'TEMP',W*.31,H*.17,15)
    c.fillStyle='#8f9294';c.fillRect(W*.08,H*.33,W*.46,6);c.fillRect(W*.08,H*.62,W*.46,6)
    c.fillStyle='#d8d6cc';['OFF','VENT','HEAT','DEF'].forEach((t,i)=>label(c,t,W*(.11+i*.135),H*.82,15))
    c.fillStyle='#060607';c.fillRect(W*.62,H*.15,W*.32,H*.7)
    c.fillStyle='#2b2b2d';for(let i=0;i<6;i++)c.fillRect(W*.63,H*(.2+i*.105),W*.3,7)
  })
  face(.217,.086,[-.1495,.1285,-.9075],-.17,.09,(c,W,H)=>{
    c.fillStyle='#050606';c.fillRect(W*.4,H*.14,W*.53,H*.27)
    c.fillStyle='#cfe3c4';[54,60,70,80,100,120,160].forEach((v,i)=>label(c,v,W*(.445+i*.073),H*.23,17))
    c.fillStyle='#e4572e';c.fillRect(W*.63,H*.15,4,H*.24)
    for(let i=0;i<5;i++){c.fillStyle='#a9acae';c.fillRect(W*(.42+i*.1),H*.52,W*.08,H*.2);c.fillStyle='#26272a';c.fillRect(W*(.42+i*.1),H*.66,W*.08,H*.06)}
    c.fillStyle='#d8d6cc';label(c,'VOL',W*.125,H*.84,15);label(c,'AM',W*.33,H*.84,15)
  })
}

export function dartCabin(groups,make,entry){
  const se=entry.edition==='se',pieces=Object.values(groups).flatMap(g=>g.children)
  const paint=pieces.find(o=>o.material.name==='Car pintura').material
  // Pieces are found by tone, so take the lists before any changes.
  const found=Object.fromEntries(Object.entries(tones).map(([k,tone])=>[k,pieces.filter(o=>o.material.color.getHex()===tone)]))
  const dress=(kind,spec,map,scale,relief=0)=>{
    const {physical,...look}=spec
    const m=new (physical?T.MeshPhysicalMaterial:T.MeshStandardMaterial)({side:T.DoubleSide,map:map&&map(),bumpMap:relief&&map?map():null,bumpScale:relief||1,...look})
    for(const o of found[kind]){
      if(scale)flatten(o,scale)
      else if(map)across(o)
      o.material=m
    }
  }
  const cabin=new T.Color(entry.cabin),dim=k=>cabin.clone().multiplyScalar(k)
  if(se){
    dress('vinyl',{name:'Car vinyl top',color:entry.vinyl,roughness:.74,envMapIntensity:.55},hide,5.5,1.1)
    const velour={physical:true,color:entry.velour,roughness:.95,sheen:1,sheenRoughness:.42,sheenColor:new T.Color(entry.velour).lerp(new T.Color(0xffffff),.28)}
    dress('seats',{name:'Car velour',...velour},pile,2.6)
    dress('doors',{name:'Car velour doors',...velour,color:new T.Color(entry.velour).multiplyScalar(.92)},pile,2.6)
    dress('carpet',{name:'Car carpet',color:dim(.5),roughness:1},pile,7)
    dress('face',{name:'Car walnut',color:0xffffff,roughness:.36},walnut,4)
  }else{
    // Painted roof, and a plain cabin in one colour.
    for(const o of found.vinyl)o.material=paint
    dress('seats',{name:'Car seat cloth',color:cabin.clone().lerp(new T.Color(0xffffff),.02),roughness:.78},bench,0)
    dress('doors',{name:'Car door vinyl',color:cabin,roughness:.54},hide,7,.35)
    dress('carpet',{name:'Car carpet',color:dim(.62),roughness:1},pile,7)
  }
  dress('dash',{name:'Car dash',color:cabin,roughness:.62},hide,9,.35)
  dress('mats',{name:'Car mats',color:dim(.3),roughness:.9})
  dress('roof',{name:'Car headlining',color:entry.lining??0xcec4ae,roughness:.92})
  const chrome=pieces.find(o=>o.material.name==='Car cromo'&&o.parent===groups.carroceria).material
  for(const o of found.bright)o.material=chrome
  const o=group(groups.interior)
  o.name='interior dash'
  pods(o,chrome)
  if(se){
    // Bright bead over the edge of the vinyl, on the pillar behind the doors.
    for(const s of [-1,1]){
      const bead=tube(groups.carroceria,chrome,.0065,[[s*.782,.9945,1.216],[s*.812,.9945,1.238],[s*.8095,.9945,1.4],[s*.808,.9945,1.54],[s*.797,.9945,1.592]],24,8)
      bead.name='carroceria bead'
      bead.castShadow=true
    }
    // Wood on the door of the glove box, in a bright frame.
    const lid=group(o,...place(.478,.2025,-.787))
    lid.rotation.x=-.34
    block(lid,chrome,.392,.083,.003,0,0,0,.004)
    const wood=mesh(lid,new T.PlaneGeometry(.384,.075),new T.MeshStandardMaterial({name:'Car walnut lid',map:walnut(),roughness:.36}),0,0,.0024)
    wood.geometry.attributes.uv.array.forEach((v,i,uv)=>{uv[i]=v*(i%2?.3:1.5)})
    mesh(lid,new T.CylinderGeometry(.014,.014,.006,28),chrome,-.02,.012,.004,Math.PI/2)
    // Lever of the TorqueFlite, on the right of the column.
    const black=new T.MeshStandardMaterial({name:'Car lever knob',color:0x131314,roughness:.45})
    tube(o,chrome,.0048,[[-.33,.835,-.455],[-.28,.868,-.435],[-.205,.905,-.41]],10,10)
    mesh(o,new T.CapsuleGeometry(.0085,.024,6,14),black,-.192,.911,-.406,0,0,Math.PI/2-1.1)
  }
}

/** One wide rectangular clock with the figures on a flat arc. */
export function dartDials({width,height,top,sweep,automatic,dials:[,[mx,my,radius]]}){
  const px=1536/width
  return canvasMap(1536,Math.round(height*px),(c,w,h)=>{
    const ink='#d9e4d2',R=radius*px,X=w/2+mx*px,Y=h/2-my*px,font=(size,weight='bold')=>{c.font=`${weight} ${size}px Arial, sans-serif`}
    c.fillStyle='#0c0d0d';c.fillRect(0,0,w,h)
    c.strokeStyle='#c9ccce';c.lineWidth=7;c.beginPath();c.roundRect(12,12,w-24,h-24,22);c.stroke()
    c.textAlign='center';c.textBaseline='middle';c.fillStyle=ink
    // The scale follows a box with round shoulders around the needle.
    const edge=(a,wide,tall)=>{
      const x=Math.sin(a),y=-Math.cos(a),n=3,k=(Math.abs(x/wide)**n+Math.abs(y/tall)**n)**(-1/n)
      return [X+x*k,Y+y*k]
    }
    c.strokeStyle=ink
    for(let v=0;v<=top;v+=5){
      const a=sweep*(2*v/top-1)*Math.PI,big=v%20===0
      const p=edge(a,R*1.62,R*1.14),q=edge(a,R*(big?1.45:1.54),R*(big?.97:1.05))
      c.lineWidth=big?9:4;c.beginPath();c.moveTo(...p);c.lineTo(...q);c.stroke()
      if(big){font(R*.16);c.fillText(v,...edge(a,R*1.2,R*.79))}
    }
    font(R*.13,'');c.fillText('km/h',X,Y-R*.4)
    c.fillStyle='#e9e4d4';c.fillRect(X-R*.36,Y+R*.2,R*.72,R*.18)
    c.fillStyle='#17171a';font(R*.15);c.fillText('078 318',X,Y+R*.3)
    if(automatic){
      c.fillStyle=ink;font(R*.17)
      ;[...'PRND21'].forEach((t,i)=>c.fillText(t,X+(i-2.5)*R*.25,Y+R*.55))
      c.fillStyle='#f0502c';c.fillRect(X+.5*R*.25-R*.075,Y+R*.65,R*.15,6)
    }
    // Temperature and charge on the left, fuel and the lamps on the right.
    const gauge=(x,y,name,low,high,at)=>{
      c.strokeStyle=ink;c.lineWidth=4;c.beginPath();c.arc(x,y,R*.27,Math.PI*1.2,Math.PI*1.8);c.stroke()
      c.fillStyle=ink;font(R*.11);c.fillText(low,x-R*.25,y-R*.02);c.fillText(high,x+R*.25,y-R*.02);c.fillText(name,x,y+R*.12)
      c.strokeStyle='#f0502c';c.lineWidth=6;c.beginPath();c.moveTo(x,y);c.lineTo(x+R*.25*Math.cos(at),y+R*.25*Math.sin(at));c.stroke()
    }
    gauge(w*.105,h*.34,'TEMP','C','H',-1.8);gauge(w*.105,h*.76,'ALT','D','C',-1.5)
    gauge(w*.895,h*.34,'FUEL','E','F',-1.1)
    ;[['BRAKE','#2c100e'],['OIL','#2c100e']].forEach(([t,colour],i)=>{
      c.fillStyle=colour;c.fillRect(w*.845,h*(.58+i*.17),w*.1,h*.12)
      c.fillStyle='#8d5f57';font(R*.12);c.fillText(t,w*.895,h*(.642+i*.17))
    })
  })
}
