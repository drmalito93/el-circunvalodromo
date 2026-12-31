// The map of a race on a circuit: the whole lap when it fits, with everybody on
// it. On the long circuits a dot would say nothing, so the map follows the
// driver, turned the way the road goes, and shows who comes next.
const whole=1500,step=5
export const reach={ahead:300,behind:120}
export const paints={you:'#ffc329',rival:'#f4f6f5',person:'#6fd0ff'}
const outlines=new WeakMap()
export function outline(circuit){
  let shape=outlines.get(circuit)
  if(!shape){
    const n=Math.ceil(circuit.length/step),points=Array.from({length:n},(_,i)=>{const {x,z}=circuit.sample(i*circuit.length/n);return [x,z]})
    const side=k=>{const list=points.map(p=>p[k]);return [Math.min(...list),Math.max(...list)]},[x0,x1]=side(0),[z0,z1]=side(1)
    outlines.set(circuit,shape={points,x0,x1,z0,z1,fits:Math.max(x1-x0,z1-z0)<whole})
  }
  return shape
}
// Where a car is, on the road or off it.
export function spot(v){
  const {x,z}=v.excursion?.location??v.field??{}
  if(x!==undefined)return {x,z}
  const p=v.track.sample(v.s)
  return {x:p.x+Math.cos(p.heading)*v.offset,z:p.z+Math.sin(p.heading)*v.offset}
}
// Everyone on the road, the driver last so that nobody covers them.
export function runners(field,players){
  return [...field.drivers.filter(d=>!d.gone).map(d=>({v:d.v,kind:'rival'})),
    ...field.others.filter(o=>!o.away&&!players.includes(o.v)).map(o=>({v:o.v,kind:'person'})),
    ...players.map((v,i)=>({v,kind:i?'person':'you'})).reverse()]
}
// The pixel of any place of the world. `turn` is the heading that points up.
export function plan({x0,x1,z0,z1},W,H,follow=null){
  if(follow){
    const {x,z,turn}=follow,k=H/(reach.ahead+reach.behind),co=Math.cos(turn),si=Math.sin(turn)
    return {k,at:p=>[W/2+((p.x-x)*co+(p.z-z)*si)*k,(reach.ahead-(p.x-x)*si+(p.z-z)*co)*k]}
  }
  // North is up, as on any map.
  const edge=.1*Math.min(W,H),k=Math.min((W-2*edge)/(x1-x0),(H-2*edge)/(z1-z0)),mx=(x0+x1)/2,mz=(z0+z1)/2
  return {k,at:p=>[W/2+(p.x-mx)*k,H/2+(p.z-mz)*k]}
}
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
export function drawMinimap(canvas,circuit,cars,{still=false}={}){
  const wide=canvas.clientWidth,tall=canvas.clientHeight
  if(!wide||!cars.length)return
  const ratio=Math.min(3,globalThis.devicePixelRatio||1),W=Math.round(wide*ratio),H=Math.round(tall*ratio)
  if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
  const g=canvas.getContext('2d'),shape=outline(circuit),me=cars.at(-1).v
  let follow=null
  if(!shape.fits&&!still){
    const {heading}=circuit.sample(me.s),was=canvas.turn??heading
    // The road may double back in a few metres. The map takes a moment longer.
    canvas.turn=Math.abs(wrap(heading-was))<.002?heading:was+wrap(heading-was)*.08
    follow={...spot(me),turn:canvas.turn}
  }
  const {at}=plan(shape,W,H,follow),dot=Math.min(W,H)*.032
  g.setTransform(1,0,0,1,0,0)
  g.clearRect(0,0,W,H)
  g.lineJoin=g.lineCap='round'
  const {points}=shape,far=reach.ahead+reach.behind,trace=()=>{
    g.beginPath()
    let pen=false
    for(let i=0;i<=points.length;i++){
      const [x,z]=points[i%points.length]
      if(follow&&(Math.abs(x-follow.x)>far||Math.abs(z-follow.z)>far)){pen=false;continue}
      const [a,b]=at({x,z})
      if(pen)g.lineTo(a,b);else g.moveTo(a,b)
      pen=true
    }
    g.stroke()
  }
  g.strokeStyle='#0b141c';g.lineWidth=dot*2;trace()
  g.strokeStyle='#7d8a92';g.lineWidth=dot*1.15;trace()
  // The line, across the road.
  const line=circuit.sample(0),[a,b]=at(line),angle=line.heading-(follow?.turn??0)
  g.strokeStyle='#ff5238';g.lineWidth=dot*.75;g.lineCap='butt'
  g.beginPath();g.moveTo(a-Math.cos(angle)*dot*1.7,b-Math.sin(angle)*dot*1.7);g.lineTo(a+Math.cos(angle)*dot*1.7,b+Math.sin(angle)*dot*1.7);g.stroke()
  for(const {v,kind} of cars){
    const [x,y]=at(spot(v)),r=dot*(kind==='rival'?1.35:1.75)
    if(x<-r||y<-r||x>W+r||y>H+r)continue
    g.beginPath();g.arc(x,y,r,0,7)
    g.fillStyle=paints[kind];g.strokeStyle='#0b141c';g.lineWidth=dot*.55
    g.stroke();g.fill()
  }
}
