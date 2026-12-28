import * as T from 'three'
import {canvasMap} from '../dacia1300/cabParts.js'
import {layCloth} from './sprint.js'

// Charcoal tweed with light flecks in staggered rows, as on the seats.
function tweed(){
  if(typeof document==='undefined')return null
  const map=canvasMap(256,256,(c,w,h)=>{
    let seed=23
    const chance=()=>(seed=seed*16807%2147483647)/2147483647
    for(let y=0;y<h;y+=8)for(let x=0;x<w;x+=8){
      const row=y/8,light=(x/8+row)%2===0,v=(light?104:52)+Math.floor(chance()*26)
      c.fillStyle=`rgb(${v},${v+1},${v+4})`;c.fillRect(x,y,8,8)
      c.fillStyle='rgba(16,17,20,.55)';c.fillRect(x,y+6,8,2)
    }
  })
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.anisotropy=8
  return map
}
export const mazdaCloth=groups=>layCloth(groups,[88,90,94],tweed,.10)

// Orange figures on black: speed at the left, engine revs at the right, and
// between them a small square with the temperature and the fuel.
export function mazdaDials({width,height,top,dials:[rev,speed]},redline){
  const px=1536/width
  return canvasMap(1536,Math.round(height*px),(c,w,h)=>{
    const ink='#ff9a2e',X=x=>w/2+x*px,Y=y=>h/2-y*px
    c.fillStyle='#0b0b0c';c.fillRect(0,0,w,h)
    c.textAlign='center';c.textBaseline='middle'
    const dial=([x,y,radius],count,small,label,unit,hot,size)=>{
      const R=radius*px,angle=t=>(-.75+1.5*t)*Math.PI
      c.save();c.translate(X(x),Y(y))
      c.fillStyle='#121214';c.beginPath();c.arc(0,0,R*1.07,0,7);c.fill()
      if(hot<1){c.strokeStyle='#d4301c';c.lineWidth=R*.08;c.beginPath();c.arc(0,0,R*.95,angle(hot)-Math.PI/2,angle(1)-Math.PI/2);c.stroke()}
      for(let i=0;i<=count*small;i++){
        const big=i%small===0,wide=R*(big?.04:.018),a=angle(i/count/small)
        c.save();c.rotate(a);c.fillStyle=ink;c.fillRect(-wide/2,-R,wide,R*(big?.15:.09));c.restore()
        if(!big)continue
        c.fillStyle=ink;c.font=`bold ${R*size}px Arial, sans-serif`
        c.fillText(label(i/small),Math.sin(a)*R*.7,-Math.cos(a)*R*.7)
      }
      c.fillStyle=ink;c.font=`${R*.12}px Arial, sans-serif`;c.fillText(unit,0,-R*.32)
      return ()=>c.restore()
    }
    let done=dial(speed,top/20,2,i=>i*20,'km/h',1,.155)
    const R=speed[2]*px
    c.fillStyle='#050506';c.fillRect(-R*.33,R*.36,R*.66,R*.17)
    c.fillStyle='#e9e4d8';c.font=`bold ${R*.14}px "Courier New", monospace`;c.fillText('132 323',0,R*.45)
    done()
    done=dial(rev,8,2,i=>i,'x1000 r/min',redline/8000,.2)
    done()
    // Temperature and fuel: two arcs back to back, each with its needle.
    const s=.023*px
    c.strokeStyle='#3a3a3d';c.lineWidth=s*.06;c.strokeRect(X(0)-s*1.05,Y(.012)-s*1.05,s*2.1,s*2.1)
    for(const [side,low,high,share] of [[-1,'C','H',.5],[1,'E','F',.72]]){
      c.save();c.translate(X(0)+side*s*.98,Y(.012))
      c.strokeStyle=ink;c.lineWidth=s*.05
      const from=side<0?-Math.PI*.33:Math.PI*.67
      c.beginPath();c.arc(0,0,s*.8,from,from+Math.PI*.66);c.stroke()
      c.fillStyle=ink;c.font=`bold ${s*.26}px Arial, sans-serif`
      c.fillText(high,-side*s*.24,-s*.78);c.fillText(low,-side*s*.24,s*.80)
      const a=(share-.5)*1.9
      c.strokeStyle='#ffb060';c.lineWidth=s*.055;c.beginPath();c.moveTo(0,0);c.lineTo(-side*Math.cos(a)*s*.72,-Math.sin(a)*s*.72);c.stroke()
      c.restore()
    }
    // A row of warning lamps under the square.
    for(const [i,tone] of ['#8a1c14','#8a5a10','#1b7a3a','#1c4f97'].entries()){
      c.fillStyle=tone;c.fillRect(X(-.021+.0115*i),Y(-.026),.008*px,.0055*px)
    }
  })
}
