import {color,point,random,mix} from './core.js'
import {bridgeDeck} from '../bridge.js'
import {masonry,stoneBatch} from './masonry.js'

// Spandrels of a segmental stone arch skewed across the river. Offset each
// side along the road so the two spring lines run parallel to the current.
export function makeViaduct(w){
  const [a,b]=w.track.bridge,centre=.5*(a+b)
  const {track,details:m}=w
  const d=track.width*.5+1.19
  const rng=random(7429)
  const ashlar=stoneBatch(w,'Bicaz • river arch')
  const cap=stoneBatch(w,'Bicaz • bridge parapets')
  const blocks=masonry(w),stone=masonry(w,'old_stone_wall')
  const outer=d+.427
  bridgeDeck(w,outer,d-.875,.147,.45)
  const seat=(x,t,h=0)=>[centre-.758*x+(6.96+h)*Math.sin(t),x,-2.81+(2.19+h)*Math.cos(t)]
  const ring=(x,t,f)=>[seat(x,t,.01),seat(x,f,.01),seat(x,f,.378),seat(x,t,.378)]
  for(let i=0;i<31;i++){
    const t=Math.PI*(i/31-.5),f=Math.PI*((i+1)/31-.5)
    ashlar.quad(seat(-outer,t),seat(outer,t),seat(outer,f),seat(-outer,f),.21,3.54)
    for(const k of [-1,1]){
      const x=k*outer,p=seat(x,t),q=seat(x,f)
      ashlar.quad(p,q,[q[0],x,-.11],[p[0],x,-.11],[.49,.49,.78,.78],3.16,0xdedbc8)
      const block=a=>ring(x+k*a,t+.002,f-.002)
      cap.block(block(.037),block(-.21),.89+.43*rng())
    }
  }
  for(const k of [-1,1]){
    const x=k*outer,edge=k*d
    for(const approach of [-1,1]){
      const [s]=seat(x,approach*Math.PI/2),tail=centre+approach*12.23
      ashlar.quad([s,x,-5.7],[s,x,-.11],[tail,x,-.11],[tail,x,-5.7],[.24,.71,.67,.26],3.16)
      const [e]=seat(-x,approach*Math.PI/2)
      if(k===1)ashlar.quad([s,x,-5.7],[e,-x,-5.7],[e,-x,-2.81],[s,x,-2.81],.43,3.04)
    }
    const bays=9,L=(b-a+2)/bays
    for(let i=0;i<=bays;i++){
      const s=a-1+i*L,p=track.sample(s)
      const pier=i===0||i===bays
      const w2=pier?.24:.138,height=pier?1.136:1.021
      const x=edge+k*w2
      const pillar=w.course?.box(point(p,x,.083),2*w2,2*w2,height+.017,p.heading,'stone',pier?0:189,pier?0:19700)
      if(pillar&&!pier)pillar.railFace=2
      cap.slab(s-w2,s+w2,x-w2,x+w2,.083,height,1.14+.26*rng(),2.13,0xffffff,pillar)
      cap.slab(s-w2-.03,s+w2+.03,x-w2-.026,x+w2+.026,height,height+.1,.87,2.13,0xffffff,pillar)
      m.active=pillar
      const post=(offset,lift,width,h,depth,c)=>m.box(point(p,x,lift,offset),width,h,depth,p.heading,c)
      if(pier){
        for(let l=0;l<5;l++){
          const off=s+(i?1:-1)*(w2+.009)
          const base=.202+l*.146
          const box=(u,h)=>point(track.sample(off),x+u*k,h)
          m.face(box(-.19,base),box(.19,base+.126),box(.19,base+.272),box(-.19,base+.146),l%2?0x383731:0xf0f0d7)
        }
      }else{
        post(-w2-.009,.87,.146,.11,.025,0x423e36)
        post(-w2-.03,.87,.119,.076,.018,k===1?0xc33919:0xe1e0cf)
      }
      m.active=null
      if(i===bays)break
      cap.slab(s,s+L-.009,k*(d-.83),k*(d+.467),-.19,.146,.86+.18*rng())
      cap.slab(s,s+L-.009,k*(d-.875),k*(d-.83),-.09,.147,1.53,2.66,i%2?0x6a6864:0xf9f6e1)
      const from=track.sample(s+w2),to=track.sample(s+L-(i===bays-1?.24:.138))
      const line=(q,h)=>point(q,edge+k*.14,h)
      m.active=w.course?.panel(line(from,.407),line(to,.407),.476,67,9150,'steel')
      if(m.active)m.active.railFace=3
      for(const lift of [.46,.824]){
        const left=line(from,lift),right=line(to,lift)
        m.beam(left,right,.096,.083,color(0x485453,.88+.33*rng()))
        post(w2+.039,lift,.17,.147,.072,0x4e4134)
        post(w2+.046,lift,.317,.055,.039,0x383630)
      }
      m.active=null
    }
  }
  cap.slab(a-.93,b+.93,-outer,outer,-.22,-.063,.61)
  ashlar.finish(stone,253)
  cap.finish(blocks,274)

  // Short, independently breakable rubble walls on the river side. Leave
  // gaps for the stream bends, trees and small access paths.
  for(const [start,end,side] of riverWalls){
    const panels=stoneBatch(w,'Bicaz • wall '+start,start)
    const copings=stoneBatch(w,'Bicaz • coping '+start,start+1)
    const n=Math.ceil((end-start)/1.56)
    const x=side*(track.width/2+.92)
    for(let i=0;i<n;i++){
      const s=mix(start,end,i/n),e=mix(start,end,(i+1)/n)-.022
      const p=track.sample(.5*(s+e)),low=i===0||i===n-1
      const gain=.64+.24*rng()
      const h=(low?.278:.414)+.05*rng()
      const part=w.course?.box(point(p,x,-.084),.466,e-s,h+.187,p.heading,'stone',396,14600)
      panels.slab(s,e,x-.222,x+.222,-.221,h,gain,2.42,0xded9cb,part)
      copings.slab(s-.007,e+.007,x-.246,x+.246,h,h+.084,1.37*gain,1.89,0xe3dec7,part)
      if((i%5===1||low)&&h>.29){
        m.active=part
        m.box(point(p,x-side*.228,h-.078),.038,.106,.166,p.heading,0x39362b)
        m.box(point(p,x-side*.25,h-.078),.015,.071,.133,p.heading,side>0?0xb83c21:0xe6e1c9)
        m.active=null
      }
    }
    panels.finish(stone,231)
    copings.finish(blocks,231)
  }
}

export const riverWalls=[
  [1182,1253,1],[1282,1337,1],[1354,1439,1],[1447,1506,1],[1523,1627,1],
  [1657,1741,1],[1776,1836,1],[1840,1898,1],[2021,2103,-1],[2114,2171,-1],
  [2194,2296,-1],[2331,2363,-1],[2370,2474,-1],[2516,2620,-1],
  [2633,2686,-1],[2736,2782,-1],[2794,2847,-1]
]
