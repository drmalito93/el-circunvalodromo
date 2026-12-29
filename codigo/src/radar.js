import {models} from './traffic.js'

// The radar of NO VECI: the road ahead turned the way the car points, with
// everybody on it. It shows who comes round a bend before the bend does.
export const range={ahead:88,behind:20}
const deep=range.ahead+range.behind
function eye(v){
  const p=v.track.sample(v.s),{x,z,heading}=v.field??{}
  return {x:x??p.x+Math.cos(p.heading)*v.offset,z:z??p.z+Math.sin(p.heading)*v.offset,heading:heading??p.heading+v.yaw}
}
function seenFrom({x,z,heading}){
  const c=Math.cos(heading),s=Math.sin(heading)
  return p=>({right:(p.x-x)*c+(p.z-z)*s,ahead:(p.x-x)*s-(p.z-z)*c})
}
// Metres to the right and ahead of the driver, and which way each one points.
export function blips(v){
  const me=eye(v),place=seenFrom(me),t=v.traffic
  return t.cars.filter(car=>car.active).map(car=>{
    const p=t.pose(car),at=place(p),size=models[car.model]
    // The other carriageway is behind a wall: only shared asphalt is a danger.
    return {...at,turn:p.bearing-me.heading,bike:!!size.bike,length:size.halfLength*2,width:size.halfWidth*2,
      kind:!car.flow?'same':t.shared(1,car.s)?'oncoming':'apart'}
  }).filter(b=>b.ahead<range.ahead+8&&b.ahead>-range.behind-8&&Math.abs(b.right)<deep*.5)
}
export function roadLines(v){
  const place=seenFrom(eye(v)),{flows,focus}=v.traffic,step=5
  return flows.filter(track=>!track.mirror).map((track,flow)=>{
    const from=flow?-range.ahead-10:-range.behind-10,line=[]
    for(let d=from;d<from+deep+20;d+=step){
      const s=focus[flow]+d,p=track.sample(s)
      line.push({...place(p),wide:(p.left??4)+(p.right??4),shared:v.traffic.shared(flow,s)})
    }
    return line
  })
}
const colors={same:'#f4f6f5',oncoming:'#ff5238',apart:'#8b969b'}
export function drawRadar(canvas,v){
  const box=canvas.clientWidth,tall=canvas.clientHeight
  if(!box||!v.traffic)return
  const ratio=Math.min(3,globalThis.devicePixelRatio||1),W=Math.round(box*ratio),H=Math.round(tall*ratio)
  if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
  const g=canvas.getContext('2d'),k=H/deep,x=p=>W/2+p.right*k,y=p=>(range.ahead-p.ahead)*k
  g.setTransform(1,0,0,1,0,0)
  g.clearRect(0,0,W,H)
  g.lineJoin=g.lineCap='round'
  const lines=roadLines(v)
  const trace=points=>{g.beginPath();points.forEach((p,i)=>i?g.lineTo(x(p),y(p)):g.moveTo(x(p),y(p)));g.stroke()}
  for(const line of lines.toReversed()){
    g.strokeStyle='#5d6a71'
    g.lineWidth=Math.max(6,line[0].wide)*k
    trace(line)
  }
  g.strokeStyle='#ffc329b0';g.lineWidth=Math.max(1,.35*k);g.setLineDash([3*k,3*k]);g.lineCap='butt'
  if(lines[0].some(p=>p.shared))trace(lines[0].filter(p=>p.shared))
  g.setLineDash([])
  // Larger than life, or they would be specks. Bikes stay thinner.
  for(const b of blips(v)){
    const wide=b.width*(b.bike?2.2:1.6)*k,long=Math.max(b.length*(b.bike?1.8:1.25),4)*k
    g.save()
    g.translate(x(b),y(b));g.rotate(b.turn)
    g.fillStyle=colors[b.kind]
    g.beginPath();g.roundRect(-wide/2,-long/2,wide,long,wide*.35);g.fill()
    g.restore()
  }
  g.fillStyle='#ffc329';g.strokeStyle='#0b141c';g.lineWidth=.7*k
  g.beginPath();g.moveTo(W/2,(range.ahead-4.4)*k);g.lineTo(W/2+2.8*k,(range.ahead+3.4)*k);g.lineTo(W/2,(range.ahead+1.6)*k);g.lineTo(W/2-2.8*k,(range.ahead+3.4)*k);g.closePath();g.stroke();g.fill()
}
