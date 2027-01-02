import * as T from 'three'
import {group,mesh,block,canvasMap} from '../dacia1300/cabParts.js'

// The cabin of the 2121 comes with the model. The game draws its five clocks
// again, sharp enough to read, over the glasses that the model had.
const drawn=(w,h,draw)=>typeof document==='undefined'?null:canvasMap(w,h,draw)
const ink='#eceae0',lean=-.361
// The revs on the left and the road speed on the right, from the middle between them.
export const nivaClocks=[[-.0486,0,.0294],[.0486,0,.0294]]
export const nivaShape=()=>nivaClocks.map(([x,y,r])=>new T.Shape().absarc(x,y,r,0,2*Math.PI))

export function nivaDials({width,height,top,revs,dials:[rev,speed]},redline){
  const px=2048/width
  return drawn(2048,Math.round(height*px),(c,w,h)=>{
    c.fillStyle='#0c0c0d';c.fillRect(0,0,w,h)
    c.textAlign='center';c.textBaseline='middle'
    const dial=([x,y,radius],count,small,every,label,unit)=>{
      const R=radius*px,turn=t=>(-.75+1.5*t)*Math.PI
      const band=(from,to,tone)=>{c.strokeStyle=tone;c.lineWidth=R*.055;c.beginPath();c.arc(0,0,R*.88,turn(from)-Math.PI/2,turn(to)-Math.PI/2);c.stroke()}
      c.save();c.translate(w/2+x*px,h/2-y*px)
      if(!every){band((redline-500)/revs,redline/revs,'#d8b020');band(redline/revs,1,'#c8321e')}
      for(let i=0;i<=count*small;i++){
        const big=i%small===0,wide=R*(big?.042:.02)
        c.save();c.rotate(turn(i/count/small));c.fillStyle=ink;c.fillRect(-wide/2,-R*.93,wide,R*(big?.17:.10));c.restore()
        if(!big||every&&i/small%every)continue
        const a=turn(i/count/small)
        c.fillStyle=ink;c.font=`bold ${R*.17}px Arial, sans-serif`;c.fillText(label(i/small),Math.sin(a)*R*.60,-Math.cos(a)*R*.60)
      }
      c.fillStyle='#b9b8b0';c.font=`${R*.12}px Arial, sans-serif`;c.fillText(unit,0,-R*.30)
      return R
    }
    dial(rev,revs/1000,2,0,i=>i*10,'rpm x100')
    c.restore()
    const R=dial(speed,top/20,2,1,i=>i*20,'km/h')
    c.fillStyle='#1b1b1c';c.fillRect(-R*.30,R*.34,R*.60,R*.17)
    c.fillStyle=ink;c.font=`bold ${R*.14}px Arial, sans-serif`;c.fillText('087 412',0,R*.43)
    c.restore()
  })
}
// Fuel, temperature and oil pressure: a short scale over a small needle.
function gauge(o,make,[x,y],low,high,name,at,hot){
  const map=drawn(256,256,c=>{
    c.fillStyle='#0c0c0d';c.fillRect(0,0,256,256)
    c.translate(128,150);c.textAlign='center';c.textBaseline='middle'
    const turn=t=>(-.3+.6*t)*Math.PI
    if(hot){c.strokeStyle='#c8321e';c.lineWidth=9;c.beginPath();c.arc(0,0,92,turn(.8)-Math.PI/2,turn(1)-Math.PI/2);c.stroke()}
    for(let i=0;i<5;i++){c.save();c.rotate(turn(i/4));c.fillStyle=ink;c.fillRect(-3,-100,6,i%2?14:26);c.restore()}
    c.fillStyle=ink;c.font='bold 26px Arial, sans-serif';c.fillText(low,-62,-8);c.fillText(high,62,-8)
    c.fillStyle='#b9b8b0';c.font='22px Arial, sans-serif';c.fillText(name,0,52)
    c.rotate(turn(at));c.fillStyle='#f0502c';c.fillRect(-3.5,-86,7,98)
    c.fillStyle='#161617';c.beginPath();c.arc(0,0,15,0,7);c.fill()
  })
  const face=mesh(o,new T.CircleGeometry(.0181,40),new T.MeshStandardMaterial({name:'Car small clock',map,roughness:.45,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.32}),x,y,-.4090,lean)
  face.name='interior clock'
  const ring=mesh(o,new T.TorusGeometry(.0181,.0011,8,40),make('cromo',0xc6c9cd),x,y,-.4082,lean)
  ring.name='interior clock ring'
}
export function nivaCabin(groups,make){
  const o=groups.interior
  gauge(o,make,[-.5393,1.0504],'0','1','FUEL',.62)
  gauge(o,make,[-.5552,.9854],'50','130','°C',.45,true)
  gauge(o,make,[-.2848,1.0504],'0','8','OIL',.55)
  // The engine is left out: close the bay, so the road does not show through the grille.
  block(groups.carroceria,make('negro',0x09090a),1.30,.30,.02,0,.72,-1.40,.004).name='front backing'
}
