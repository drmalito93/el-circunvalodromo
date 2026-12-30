import * as T from 'three'
import {point,geometry,color,noise} from './core.js'
import {crown} from '../surface.js'
import {receiveLamps} from './lamps.js'
import {gridPlace} from '../circunvalar/circuits.js'

// What turns a stretch of the city into a circuit: six places painted before
// the line, and barriers across the side streets.
const places=6
export function dressCircuit(w){
  paintGrid(w)
  for(const [from,to,side] of w.track.closed)barrier(w,from,to,side)
}
function paintGrid(w){
  const {track}=w,p=[],col=[],idx=[]
  const patch=(s,d,length,width)=>{
    const start=p.length/3
    for(const [a,b] of [[0,0],[1,0],[0,1],[1,1]]){
      const at=s+a*length,across=d+(b-.5)*width,q=point(track.sample(at),across,crown(across)+.006)
      p.push(q.x,q.y,q.z)
      col.push(...color(0xe9e6d3,.6+.35*noise(across*7,at*9)))
    }
    idx.push(start,start+1,start+2,start+1,start+3,start+2)
  }
  for(let i=0;i<places;i++){
    const {s,offset}=gridPlace(track,i),front=s+2.55
    patch(front,offset,.14,2.1)
    for(const side of [-1,1])patch(front-1.1,offset+side*1.05,1.24,.12)
  }
  const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2})
  mat.onBeforeCompile=shader=>receiveLamps(shader,w,1.3)
  const paint=new T.Mesh(geometry(p,idx,col),mat)
  paint.name='Starting grid'
  paint.receiveShadow=true
  w.put(paint,146)
}
function barrier(w,from,to,side){
  const {track,details:m}=w,run=[]
  for(let s=from-1;s<=to+1;s+=.5){
    const q=point(track.sample(s),side*((side<0?track.sample(s).left:track.sample(s).right)+.6))
    q.y=w.ground(q.x,q.z)
    run.push(q)
  }
  // Blocks of the same length, whatever the edge does.
  let last=run[0],n=0
  for(const q of run.slice(1)){
    const long=Math.hypot(q.x-last.x,q.z-last.z)
    if(long<1.7)continue
    const heading=Math.atan2(q.z-last.z,q.x-last.x),mid={x:(q.x+last.x)/2,y:Math.min(q.y,last.y),z:(q.z+last.z)/2}
    const hue=n%2?0xe7e4da:0xb3271f
    m.box([mid.x,mid.y+.15,mid.z],long-.05,.42,.52,heading,hue)
    m.box([mid.x,mid.y+.56,mid.z],long-.05,.44,.24,heading,hue)
    w.course?.panel(last,q,.9,0,0,'concrete')
    last=q;n++
  }
}
