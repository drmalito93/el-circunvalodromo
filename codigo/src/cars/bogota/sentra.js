import * as T from 'three'
import {canvasMap} from '../dacia1300/cabParts.js'
import {Spool} from '../../turbo.js'
import {layCloth} from './sprint.js'

// Grey cloth with a fine check, as on the seats of the B13.
function weave(){
  if(typeof document==='undefined')return null
  const map=canvasMap(256,256,(c,w,h)=>{
    let seed=41
    const chance=()=>(seed=seed*16807%2147483647)/2147483647
    c.fillStyle='#5d616b';c.fillRect(0,0,w,h)
    for(let y=0;y<h;y+=4)for(let x=0;x<w;x+=4){
      const v=84+Math.floor(chance()*22)+((x>>5)+(y>>5)&1?9:0)
      c.fillStyle=`rgb(${v},${v+3},${v+12})`;c.fillRect(x,y,4,4)
    }
    c.fillStyle='rgba(38,46,74,.55)'
    for(let i=0;i<w;i+=64){c.fillRect(i,0,3,h);c.fillRect(0,i,w,3)}
  })
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.anisotropy=8
  return map
}
export const sentraCloth=groups=>layCloth(groups,[92,96,106],weave,.12)

// White figures on black: speed at the left, engine revs at the right, and
// between them the temperature and the fuel, one over the other.
export function sentraDials({width,height,top,dials:[rev,speed]},redline){
  const px=1536/width
  return canvasMap(1536,Math.round(height*px),(c,w,h)=>{
    const ink='#eceae2',X=x=>w/2+x*px,Y=y=>h/2-y*px
    c.fillStyle='#0a0a0b';c.fillRect(0,0,w,h)
    c.textAlign='center';c.textBaseline='middle'
    const dial=([x,y,radius],count,small,label,unit,hot,size)=>{
      const R=radius*px,angle=t=>(-.75+1.5*t)*Math.PI
      c.save();c.translate(X(x),Y(y))
      c.strokeStyle='#2c2d30';c.lineWidth=R*.03;c.beginPath();c.arc(0,0,R*1.07,0,7);c.stroke()
      if(hot<1){c.strokeStyle='#d4301c';c.lineWidth=R*.07;c.beginPath();c.arc(0,0,R*.955,angle(hot)-Math.PI/2,angle(1)-Math.PI/2);c.stroke()}
      for(let i=0;i<=count*small;i++){
        const big=i%small===0,wide=R*(big?.034:.016),a=angle(i/count/small)
        c.save();c.rotate(a);c.fillStyle=ink;c.fillRect(-wide/2,-R,wide,R*(big?.14:.08));c.restore()
        if(!big)continue
        c.fillStyle=ink;c.font=`${R*size}px Arial, sans-serif`
        c.fillText(label(i/small),Math.sin(a)*R*.71,-Math.cos(a)*R*.71)
      }
      c.fillStyle=ink;c.font=`${R*.115}px Arial, sans-serif`;c.fillText(unit,0,-R*.32)
      return ()=>c.restore()
    }
    let done=dial(speed,top/20,2,i=>i*20,'km/h',1,.155)
    const R=speed[2]*px
    c.fillStyle='#e9e6dc';c.fillRect(-R*.33,R*.38,R*.66,R*.16)
    c.fillStyle='#141415';c.font=`bold ${R*.135}px "Courier New", monospace`;c.fillText('164 903',0,R*.465)
    done()
    done=dial(rev,8,2,i=>i,'x1000 r/min',redline/8000,.2)
    done()
    const s=.023*px
    for(const [at,low,high,share] of [[.026,'C','H',.5],[-.016,'E','F',.66]]){
      c.save();c.translate(X(0),Y(at)+s*.55)
      c.strokeStyle=ink;c.lineWidth=s*.05
      c.beginPath();c.arc(0,0,s*.9,-Math.PI*.85,-Math.PI*.15);c.stroke()
      c.fillStyle=ink;c.font=`bold ${s*.27}px Arial, sans-serif`
      c.fillText(low,-s*.62,s*.02);c.fillText(high,s*.62,s*.02)
      const a=-Math.PI*(.85-.7*share)
      c.strokeStyle='#ff6a2a';c.lineWidth=s*.07;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a)*s*.8,Math.sin(a)*s*.8);c.stroke()
      c.restore()
    }
    for(const [i,tone] of ['#8a1c14','#8a5a10','#1b7a3a','#1c4f97'].entries()){
      c.fillStyle=tone;c.fillRect(X(-.021+.0115*i),Y(-.046),.008*px,.0055*px)
    }
  })
}

// ---- The coupé, after photographs of the car
// Taupe velour in fine slanted lines, with pale seams.
function velour(){
  if(typeof document==='undefined')return null
  const map=canvasMap(256,256,(c,w,h)=>{
    let seed=29
    const chance=()=>(seed=seed*16807%2147483647)/2147483647
    for(let y=0;y<h;y+=4)for(let x=0;x<w;x+=4){
      const v=98+Math.floor(chance()*16)+((x+y)%16<8?8:0)
      c.fillStyle=`rgb(${v+5},${v-2},${v-1})`;c.fillRect(x,y,4,4)
    }
    c.fillStyle='rgba(196,188,186,.5)'
    for(let y=0;y<h;y+=10)c.fillRect(0,y,2,6)
  })
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.anisotropy=8
  return map
}
export const coupeCloth=groups=>layCloth(groups,[112,104,105],velour,.12)

// The factory cluster came without a rev counter. Its road speed is in miles
// per hour, with kilometres on a small inner ring.
export function milesDials({width,height,top,dials:[,speed]}){
  const px=1536/width
  return canvasMap(1536,Math.round(height*px),(c,w,h)=>{
    const ink='#dcdad2',X=x=>w/2+x*px,Y=y=>h/2-y*px,R=speed[2]*px,angle=t=>(-.75+1.5*t)*Math.PI
    c.fillStyle='#0a0a0b';c.fillRect(0,0,w,h)
    c.textAlign='center';c.textBaseline='middle'
    c.save();c.translate(X(speed[0]),Y(speed[1]))
    const ring=(step,last,scale,from,long,every,size,at)=>{
      for(let v=0;v<=last;v+=step){
        const a=angle(v*scale/top),big=v%every===0
        c.save();c.rotate(a);c.fillStyle=ink;c.fillRect(-R*(big?.016:.008),-R*from,R*(big?.032:.016),R*long*(big?1:.6));c.restore()
        if(!big)continue
        c.fillStyle=ink;c.font=`${R*size}px Arial, sans-serif`;c.fillText(v,Math.sin(a)*R*at,-Math.cos(a)*R*at)
      }
    }
    ring(5,120,1.609,1,.13,20,.17,.74)
    ring(20,180,1,.56,.05,40,.085,.43)
    c.fillStyle=ink;c.font=`${R*.12}px Arial, sans-serif`;c.fillText('MPH',0,-R*.22)
    c.font=`${R*.075}px Arial, sans-serif`;c.fillText('km/h',0,R*.62)
    c.fillStyle='#16171a';c.fillRect(-R*.36,R*.24,R*.72,R*.17)
    c.fillStyle=ink;c.font=`bold ${R*.14}px "Courier New", monospace`;c.fillText('209 264',0,R*.33)
    c.restore()
    const s=.030*px
    for(const [x,name,low,high,share] of [[.045,'TEMP','C','H',.45],[.112,'FUEL','E','F',.62]]){
      c.save();c.translate(X(x),Y(-.008))
      c.strokeStyle=ink;c.lineWidth=s*.045
      c.beginPath();c.arc(0,0,s*.9,-Math.PI*.85,-Math.PI*.15);c.stroke()
      c.fillStyle=ink;c.font=`${s*.24}px Arial, sans-serif`
      c.fillText(low,-s*.62,s*.02);c.fillText(high,s*.62,s*.02);c.fillText(name,0,-s*1.12)
      const a=-Math.PI*(.85-.7*share)
      c.strokeStyle='#ff5a2a';c.lineWidth=s*.06;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a)*s*.8,Math.sin(a)*s*.8);c.stroke()
      c.restore()
    }
  })
}

// Black faces with white figures and red needles. Angles run clockwise from
// the top, in degrees.
const revAngle=rpm=>160+23.8*T.MathUtils.clamp(rpm/1000,0,10)
const barAngle=bar=>bar>0?190+115*Math.min(bar,2):190+70*Math.max(bar,-1)
function face(draw){
  return typeof document==='undefined'?null:canvasMap(1024,1024,(c,w)=>{
    const R=w/2
    c.translate(R,R);c.textAlign='center';c.textBaseline='middle'
    draw(c,R,(at,from,long,wide,tone)=>{c.save();c.rotate(at*Math.PI/180);c.fillStyle=tone;c.fillRect(-R*wide/2,-R*from,R*wide,R*long);c.restore()},
      (text,at,from,size,font='bold')=>{c.font=`${font} ${R*size}px Arial, sans-serif`;c.fillText(text,Math.sin(at*Math.PI/180)*R*from,-Math.cos(at*Math.PI/180)*R*from)})
  })
}
const revFace=()=>face((c,R,tick,figure)=>{
  // carbon weave
  c.fillStyle='#0b0c0d';c.fillRect(-R,-R,2*R,2*R)
  for(let y=-32;y<32;y++)for(let x=-32;x<32;x++)if((x+y)&1){
    c.fillStyle=y&1?'#25282b':'#1b1d20';c.fillRect(x*R/32,y*R/32,R/32,R/32)
  }
  for(let i=0;i<=100;i++)tick(revAngle(i*100),.97,i%10?.07:.14,i%10?.010:.026,'#f0c81e')
  c.fillStyle='#f4f4f2'
  for(let i=0;i<=10;i++)figure(i,revAngle(i*1000),.70,.19)
  c.fillStyle='#f0c81e'
  c.font=`italic 900 ${R*.115}px Arial, sans-serif`;c.fillText('SPORT-COMP',-R*.02,-R*.38);c.fillText('AUTO METER',-R*.14,R*.30)
})
const barFace=()=>face((c,R,tick,figure)=>{
  c.fillStyle='#0c0d0e';c.fillRect(-R,-R,2*R,2*R)
  for(let i=-10;i<=20;i++)tick(barAngle(i/10),.95,i%5?.09:.17,i%5?.018:.034,'#f4f4f2')
  c.fillStyle='#f4f4f2'
  for(const v of [-1,-.5,0,.5,1,1.5,2])figure(Math.abs(v),barAngle(v),.62,.17)
  c.font=`bold ${R*.13}px Arial, sans-serif`;c.fillText('BAR',R*.02,-R*.06-R*.2)
  c.fillStyle='#d8262a';c.font=`italic 900 ${R*.16}px Arial, sans-serif`;c.fillText('BOOST',R*.02,R*.24)
})
/** The rev counter by the pillar, its shift light, and the turbo gauge. Each
 * is [x, y, z, radius]; the light sits beside the rev counter, in its axes. */
export function penixGauges({tach,boost,light,eye,turbo,shift}){
  return parent=>{
    const spool=new Spool(turbo),red=new T.MeshBasicMaterial({name:'Gauge needle',color:0xe8241c,toneMapped:false})
    const dark=new T.MeshStandardMaterial({color:0x141415,roughness:.4})
    const gauge=(name,[x,y,z,r],map)=>{
      const o=new T.Group()
      o.name=name
      o.position.set(x,y,z)
      o.lookAt(...eye)
      o.add(new T.Mesh(new T.CircleGeometry(r*.985,48),new T.MeshStandardMaterial({name:'Gauge face',map,roughness:.5,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.3})))
      const hand=new T.Group(),blade=new T.Mesh(new T.PlaneGeometry(r*.05,r*.8),red),hub=new T.Mesh(new T.CircleGeometry(r*.13,24),dark)
      blade.position.y=r*.41
      hub.position.z=.0006
      hand.position.z=.0018
      hand.add(blade,hub);o.add(hand)
      parent.add(o)
      return {o,point:degrees=>{hand.rotation.z=-degrees*Math.PI/180}}
    }
    const revs=gauge('Rev counter',tach,revFace()),bar=gauge('Turbo gauge',boost,barFace())
    const lens=new T.Mesh(new T.CircleGeometry(light[3],28),new T.MeshBasicMaterial({name:'Shift light',color:0x4a0a0a,toneMapped:false}))
    lens.name='Shift light'
    lens.position.set(light[0],light[1],light[2])
    revs.o.add(lens)
    return ({time,rpm=0,throttle=0}={})=>{
      revs.point(revAngle(rpm))
      bar.point(barAngle(spool.follow(time??0,rpm,throttle)))
      lens.material.color.set(rpm>=shift?0xff2212:0x4a0a0a)
    }
  }
}
