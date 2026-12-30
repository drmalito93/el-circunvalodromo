import * as T from 'three'
import {canvasMap} from '../dacia1300/cabParts.js'
import {layCloth} from './sprint.js'

// Plain grey cloth with a fine diagonal weave, as on the seats and the doors.
function weave(){
  if(typeof document==='undefined')return null
  const map=canvasMap(256,256,(c,w,h)=>{
    let seed=41
    const chance=()=>(seed=seed*16807%2147483647)/2147483647
    for(let y=0;y<h;y+=4)for(let x=0;x<w;x+=4){
      const v=(((x+y)/4)%4<2?84:104)+Math.floor(chance()*18)
      c.fillStyle=`rgb(${v},${v+4},${v+6})`;c.fillRect(x,y,4,4)
    }
  })
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.anisotropy=8
  return map
}
export const r9Cloth=groups=>layCloth(groups,[92,95,97],weave,.09)

// White figures and red needles on black: speed at the left, revs at the right
// with their red zone, temperature and fuel between them and a column of
// warning lamps at each end.
export function r9Dials({width,height,top,dials:[rev,speed]},redline){
  const px=1536/width
  return canvasMap(1536,Math.round(height*px),(c,w,h)=>{
    const ink='#f0a24a',pale='#d9d6cc',X=x=>w/2+x*px,Y=y=>h/2-y*px
    c.fillStyle='#0c0c0d';c.fillRect(0,0,w,h)
    c.textAlign='center';c.textBaseline='middle'
    const dial=([x,y,radius],count,small,label,unit,hot,size)=>{
      const R=radius*px,angle=t=>(-.75+1.5*t)*Math.PI
      c.save();c.translate(X(x),Y(y))
      c.fillStyle='#131315';c.beginPath();c.arc(0,0,R*1.08,0,7);c.fill()
      c.strokeStyle='#2b2b2e';c.lineWidth=R*.02;c.stroke()
      if(hot<1){c.strokeStyle='#e0431c';c.lineWidth=R*.09;c.beginPath();c.arc(0,0,R*.95,angle(hot)-Math.PI/2,angle(1)-Math.PI/2);c.stroke()}
      for(let i=0;i<=count*small;i++){
        const big=i%small===0,wide=R*(big?.04:.018)
        c.save();c.rotate(angle(i/count/small));c.fillStyle=big?ink:pale;c.fillRect(-wide/2,-R,wide,R*(big?.15:.08));c.restore()
        if(!big)continue
        const a=angle(i/count/small)
        c.fillStyle=ink;c.font=`bold ${R*size}px Arial, sans-serif`
        c.fillText(label(i/small),Math.sin(a)*R*.69,-Math.cos(a)*R*.69)
      }
      c.fillStyle=pale;c.font=`${R*.12}px Arial, sans-serif`;c.fillText(unit,0,R*.30)
    }
    dial(speed,top/20,2,i=>i*20,'km/h',1,.155)
    const R=speed[2]*px
    c.fillStyle='#050506';c.fillRect(-R*.33,R*.44,R*.66,R*.17)
    c.fillStyle='#e9e4d8';c.font=`bold ${R*.14}px "Courier New", monospace`;c.fillText('199 309',0,R*.53)
    c.restore()
    dial(rev,7,2,i=>i*10,'tr/min x100',redline/7000,.17);c.restore()
    // Temperature over fuel, each a short arc with its own needle.
    const s=.0235*px
    for(const [y,low,high,share,hot] of [[.030,'C','H',.45,true],[-.026,'0','1',.7,false]]){
      c.save();c.translate(X(0),Y(y-.012))
      c.strokeStyle=ink;c.lineWidth=s*.07;c.beginPath();c.arc(0,0,s*.95,Math.PI*1.2,Math.PI*1.8);c.stroke()
      c.strokeStyle='#e0431c';c.lineWidth=s*.13;c.beginPath();c.arc(0,0,s*.95,Math.PI*(hot?1.68:1.2),Math.PI*(hot?1.8:1.29));c.stroke()
      c.fillStyle=pale;c.font=`bold ${s*.3}px Arial, sans-serif`;c.fillText(low,-s*.85,-s*.25);c.fillText(high,s*.85,-s*.25)
      const a=Math.PI*(1.2+.6*share)
      c.strokeStyle='#ff5a2c';c.lineWidth=s*.07;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a)*s*.85,Math.sin(a)*s*.85);c.stroke()
      c.restore()
    }
    const lamps=['#7c1a13','#7c1a13','#8a5a10','#1c4f97','#1b7a3a','#8a5a10']
    for(const side of [-1,1])for(let i=0;i<6;i++){
      const x=X(side*.170),y=Y(.046-.018*i)
      c.fillStyle='#161618';c.fillRect(x-.010*px,y-.0065*px,.020*px,.013*px)
      c.globalAlpha=.65;c.fillStyle=lamps[(i+(side>0?3:0))%6];c.fillRect(x-.0065*px,y-.0028*px,.013*px,.0056*px);c.globalAlpha=1
    }
  })
}
