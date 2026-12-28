import * as T from 'three'
import {mergeVertices,toCreasedNormals} from 'three/addons/utils/BufferGeometryUtils.js'
import {group,mesh,block,batch,tube,ring,surface,canvasMap,seeded} from '../dacia1300/cabParts.js'
import {headLining} from './cabins.js'

// Mercedes-Benz W123. The body panels come from the source model. Everything
// here is ours, drawn after photographs: the grille, the lamps, the bumpers
// and the whole cabin, in tan or in blue. Metres, nose at -Z.
const {sin,cos,abs,sign,min,max,hypot,PI}=Math
const lerp=T.MathUtils.lerp
/** Straight lines through [x, y] pairs. */
function curve(points,x){
  let i=1
  while(i<points.length-1&&x>points[i][0])i++
  const [a,p]=points[i-1],[b,q]=points[i]
  return lerp(p,q,min(1,max(0,(x-a)/(b-a))))
}
const drawable=typeof document!=='undefined'
const picture=(w,h,draw,repeat)=>{
  if(!drawable)return null
  const map=canvasMap(w,h,draw)
  if(repeat)map.wrapS=map.wrapT=T.RepeatWrapping
  return map
}

/** Skin over a stack of rings with the same number of points. */
function loft(parent,material,rings,{closed=true,crease=.7}={}){
  const n=rings[0].length,points=rings.flat(2),faces=[]
  for(let j=0;j<rings.length-1;j++)for(let i=0;i<(closed?n:n-1);i++){
    const a=j*n+i,b=j*n+(i+1)%n
    faces.push(a,b,a+n,b,b+n,a+n)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(points,3))
  g.setIndex(faces)
  const o=toCreasedNormals(g,crease)
  o.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(o.attributes.position.count*2),2))
  return mesh(parent,o,material)
}
/** A section, as [out, height] pairs, along a path of [x, z] points. */
function sweep(parent,material,path,section,crease=.6){
  const rings=path.map(([x,z],i)=>{
    const a=path[max(0,i-1)],b=path[min(path.length-1,i+1)],d=hypot(b[0]-a[0],b[1]-a[1])
    const nx=(a[1]-b[1])/d,nz=(b[0]-a[0])/d
    return section.map(([out,y])=>[x+nx*out,y,z+nz*out])
  })
  const o=loft(parent,material,rings,{crease})
  for(const [r,back] of [[rings[0],false],[rings.at(-1),true]]){
    const c=r.reduce((s,p)=>s.map((v,k)=>v+p[k]/r.length),[0,0,0])
    loft(parent,material,back?[r,r.map(()=>c)]:[r.map(()=>c),r],{crease})
  }
  return o
}
/** Round the corners of a half path and mirror it: right end to left end. */
function across(half){
  const right=new T.CatmullRomCurve3(half.map(([x,z])=>new T.Vector3(x,0,z)),false,'centripetal').getPoints(half.length*5).map(p=>[p.x,p.z])
  return [...right.slice(1).reverse(),...right.map(([x,z])=>[-x,z])]
}

// ---------------------------------------------------------------- outside

// Height of the grille along its middle and how far back it leans. The two
// halves meet in a slight V.
const prow=[[.52,-2.134],[.6,-2.147],[.71,-2.163],[.76,-2.155],[.81,-2.141],[.84,-2.123],[.87,-2.085]]
const nose=(x,y)=>curve(prow,y)+.195*abs(x)
/** Outline of the radiator shell: wide at the shoulders, with a bowed top. */
function outline({low,high,foot,wide,corner,bow},depth){
  const half=[],top=y=>x=>y-bow*x*x
  const crown=top(high),side=y=>foot+(wide-foot)*min(1,(y-low)/(.715-low))
  for(let i=0;i<=6;i++)half.push([(foot-.012)*i/6,low])
  for(let i=1;i<=9;i++){
    const y=lerp(low+.012,crown(wide)-corner,i/9)
    half.push([side(y),y])
  }
  const cx=wide-corner,cy=crown(wide)-corner
  for(let i=1;i<=8;i++){
    const a=i/8*PI/2
    half.push([cx+corner*cos(a),cy+corner*sin(a)+(crown(cx)-crown(wide))*sin(a)])
  }
  for(let i=1;i<=10;i++){
    const x=cx*(1-i/10)
    half.push([x,crown(x)])
  }
  const all=[...half,...half.slice(1,-1).reverse().map(([x,y])=>[-x,y])]
  return all.map(([x,y])=>[x,y,depth(x,y)])
}
function star(parent,material,r,x,y,z,lean=0,thick=.004){
  const o=group(parent,x,y,z,lean),shape=new T.Shape()
  for(let i=0;i<6;i++){
    const a=PI/2+i*PI/3,d=i%2?r*.13:r*.97
    shape[i?'lineTo':'moveTo'](cos(a)*d,sin(a)*d)
  }
  const g=new T.ExtrudeGeometry(shape,{depth:thick*.3,bevelEnabled:true,bevelThickness:thick*.35,bevelSize:r*.03,bevelSegments:1})
  g.translate(0,0,-thick*.15)
  mesh(o,g,material)
  mesh(o,new T.TorusGeometry(r,thick*.5,8,40),material)
  return o
}

function grille(o,chrome,dark,slat){
  // Opening, bead, face and the long top that runs back to the bonnet.
  const open={low:.549,high:.797,foot:.293,wide:.309,corner:.022,bow:.3}
  const face={low:.531,high:.822,foot:.311,wide:.329,corner:.04,bow:.42}
  const shell={low:.527,high:.853,foot:.315,wide:.336,corner:.052,bow:.5}
  const mix=(a,b,t)=>Object.fromEntries(Object.keys(a).map(k=>[k,lerp(a[k],b[k],t)]))
  loft(o,chrome,[
    outline(open,(x,y)=>nose(x,y)+.034),
    outline(open,(x,y)=>nose(x,y)+.003),
    outline(mix(open,face,.3),(x,y)=>nose(x,y)-.004),
    outline(mix(open,face,.75),(x,y)=>nose(x,y)-.003),
    outline(face,(x,y)=>nose(x,y)+.004),
    outline(mix(face,shell,.55),(x,y)=>nose(x,y)+.013),
    outline(shell,(x,y)=>max(nose(x,y)+.028,-2.112)),
    outline({...shell,high:.862},()=>-2.075),
    outline({...shell,high:.866},x=>-2.035+.05*x*x)
  ],{crease:.9})
  // Fine louvres behind three bars and a post.
  const rows=24
  for(const s of [-1,1]){
    const turn=-s*.1926,half=.158
    for(let i=0;i<rows;i++){
      const y=.555+(i+.5)*(.79-.555)/rows
      block(o,slat,.318,.0034,.012,s*half,y,nose(half,y)+.02,0,.5,turn)
    }
    for(const y of [.611,.673,.735])block(o,chrome,.312,.0058,.013,s*.155,y,nose(.155,y)+.006,.0022,0,turn)
  }
  const post=[]
  for(let i=0;i<=6;i++){
    const y=lerp(.545,.802,i/6),z=nose(0,y)
    post.push([[-.0062,y,z+.02],[-.0062,y,z+.001],[-.003,y,z-.004],[.003,y,z-.004],[.0062,y,z+.001],[.0062,y,z+.02]])
  }
  loft(o,chrome,post,{closed:false})
  mesh(o,new T.PlaneGeometry(.61,.262),dark,0,.672,-2.052,0,PI)
  // Badge on the shell and the star that stands on it.
  const badge=group(o,0,.838,nose(0,.838)-.001,.62)
  mesh(badge,new T.CylinderGeometry(.0165,.0175,.006,28),chrome,0,0,0,PI/2)
  mesh(badge,new T.CylinderGeometry(.0125,.0125,.002,28),slat,0,0,-.0036,PI/2)
  star(badge,chrome,.0105,0,0,-.0055,0,.002)
  mesh(o,new T.CylinderGeometry(.006,.012,.014,20),chrome,0,.869,-2.078)
  mesh(o,new T.CylinderGeometry(.0028,.004,.014,12),chrome,0,.88,-2.078)
  star(o,chrome,.034,0,.919,-2.078,.08,.0046)
}

// Fluted glass over a reflector, with the bulb in the middle.
const lampFace=()=>picture(256,256,(c,w,h)=>{
  const g=c.createRadialGradient(w/2,h*.47,4,w/2,h/2,w/2)
  for(const [t,tone] of [[0,'#ffffff'],[.13,'#f4f3ec'],[.17,'#8d9091'],[.3,'#c9cccd'],[.62,'#e4e7e8'],[.85,'#aeb3b5'],[1,'#6c7073']])g.addColorStop(t,tone)
  c.fillStyle=g;c.fillRect(0,0,w,h)
  for(let x=0;x<w;x+=9){
    c.fillStyle='rgba(60,64,68,.34)';c.fillRect(x,0,2,h)
    c.fillStyle='rgba(255,255,255,.4)';c.fillRect(x+3,0,2,h)
  }
  c.fillStyle='rgba(70,74,78,.22)'
  for(const y of [.3,.62])c.fillRect(0,h*y,w,3)
})
function lamp(o,glass,chrome,dark,x,y,z,r,turn){
  const at=group(o,x,y,z,0,turn)
  const dome=new T.SphereGeometry(r*2.1,28,6,0,PI*2,0,Math.asin(1/2.1))
  dome.translate(0,-r*2.1*cos(Math.asin(1/2.1)),0)
  dome.rotateX(-PI/2)
  const p=dome.attributes.position,uv=dome.attributes.uv
  for(let i=0;i<p.count;i++)uv.setXY(i,.5+p.getX(i)/r/2,.5+p.getY(i)/r/2)
  mesh(at,dome,glass)
  mesh(at,new T.TorusGeometry(r+.002,.0042,8,48),chrome)
  mesh(at,new T.CylinderGeometry(r+.004,r+.004,.05,40,1,true),dark,0,0,.026,PI/2)
}

function bumpers(o,chrome,rubber,dark){
  const front=across([[0,-2.163],[.2,-2.149],[.4,-2.131],[.6,-2.112],[.7,-2.1],[.765,-2.08],[.812,-2.04],[.838,-1.97],[.848,-1.88],[.85,-1.78]])
  const rear=across([[0,2.528],[.2,2.523],[.4,2.513],[.6,2.501],[.72,2.49],[.785,2.47],[.83,2.43],[.852,2.36],[.86,2.25],[.861,2.13]]).reverse()
  const blade=(low,high)=>{
    const h=high-low,y=t=>low+h*t
    return [[-.055,y(1)],[-.016,y(1)],[-.005,y(.95)],[0,y(.86)],[.002,y(.72)],[.001,y(.5)],[-.001,y(.3)],[-.005,y(.12)],[-.014,y(.02)],[-.03,y(0)],[-.055,y(0)]]
  }
  const bead=(low,high)=>{
    const m=(low+high)/2,h=(high-low)/2
    return [[-.006,m+h],[.008,m+h*.94],[.015,m+h*.62],[.018,m],[.015,m-h*.62],[.008,m-h*.94],[-.006,m-h]]
  }
  sweep(o,chrome,front,blade(.418,.531),.9)
  sweep(o,chrome,rear,blade(.432,.536),.9)
  // The rubber stops short of the plate in front and runs across behind.
  for(const s of [-1,1])sweep(o,rubber,front.filter(([x])=>x*s>.268),bead(.462,.503),.9)
  sweep(o,rubber,rear,bead(.462,.508),.9)
  for(const s of [-1,1]){
    mesh(o,new T.SphereGeometry(.0205,16,10),rubber,s*.27,.4825,-2.1405).scale.set(.9,1,.85)
    // Heads of the bolts on the upper edge.
    mesh(o,new T.SphereGeometry(.006,10,6),chrome,s*.47,.532,-2.108)
    mesh(o,new T.SphereGeometry(.006,10,6),chrome,s*.47,.537,2.49)
  }
  // Rubber apron between the bumpers and the body.
  sweep(o,dark,front.map(([x,z])=>[x*.965,z+.045]),[[-.05,.535],[.02,.532],[.02,.42],[-.05,.42]])
  sweep(o,dark,rear.map(([x,z])=>[x*.965,z-.045]),[[-.05,.54],[.02,.537],[.02,.434],[-.05,.434]])
}

function wipers(parent,metal,rubber){
  // At rest along the foot of the screen, both towards the driver.
  for(const [x,reach] of [[.43,-.42],[-.12,-.44]]){
    const foot=[x,.957,-.885],tip=[x+reach*.62,.992,-.862]
    mesh(parent,new T.CylinderGeometry(.011,.013,.018,16),rubber,...foot)
    tube(parent,metal,.0042,[foot,[x+reach*.3,.984,-.872],tip],8,6)
    block(parent,rubber,.46,.011,.005,x+reach*.58,.985,-.868,.002,-.55,0,-.04)
  }
}

function exteriorTrim(groups,make){
  const o=new T.Group()
  const chrome=make('cromo','#c8cace'),slat=make('cromo','#6f7276'),dark=make('negro','#08080a'),rubber=make('negro','#141416')
  const lampGlass=make('faro','#ffffff')
  slat.roughness=.42
  lampGlass.map=lampGlass.emissiveMap=lampFace()
  lampGlass.metalness=.2
  grille(o,chrome,dark,slat)
  for(const s of [-1,1]){
    lamp(o,lampGlass,chrome,dark,s*.585,.676,-2.016,.083,-s*.13)
    lamp(o,lampGlass,chrome,dark,s*.415,.676,-2.043,.063,-s*.13)
  }
  bumpers(o,chrome,rubber,dark)
  batch(o)
  for(const part of [...o.children]){
    part.name='carroceria '+part.material.name
    part.castShadow=part.receiveShadow=true
    groups.carroceria.add(part)
  }
  const blades=new T.Group()
  wipers(blades,slat,rubber)
  batch(blades)
  groups.limpiabrisas.add(...blades.children)
}

// ----------------------------------------------------------------- inside

const tones={
  // Tan MB-Tex under a black dash, and blue check cloth with a blue dash.
  beige:{seat:'#b98a55',trim:'#b58854',carpet:'#8d6a42',dash:'#1b1c1f',roof:'#c3ab86',lid:'#a97d4b'},
  azul:{seat:'#405a83',trim:'#3b5280',carpet:'#1c2740',dash:'#2a3d60',roof:'#aeb2b6',lid:'#344a72'}
}
const wood=()=>picture(512,256,(c,w,h)=>{
  c.fillStyle='#6b3418';c.fillRect(0,0,w,h)
  const r=seeded(123)
  for(let i=0;i<150;i++){
    const y=r()*h,a=2+r()*5,p=r()*6
    c.strokeStyle=`rgba(${r()<.6?'34,13,6':'158,86,42'},${.12+r()*.4})`;c.lineWidth=.6+r()*2.6
    c.beginPath()
    for(let x=0;x<=w;x+=16)c.lineTo(x,y+a*sin(x/w*PI*2+p))
    c.stroke()
  }
},true)
const cloth=(kind,t)=>picture(128,128,(c,w,h)=>{
  c.fillStyle=t.seat;c.fillRect(0,0,w,h)
  if(kind==='azul'){
    // Small check: pale threads one way, dark ones the other.
    for(let y=0;y<h;y+=4){c.fillStyle=y%8?'rgba(20,32,62,.22)':'rgba(190,206,232,.1)';c.fillRect(0,y,w,2)}
    for(let x=0;x<w;x+=16){c.fillStyle='rgba(205,217,238,.4)';c.fillRect(x,0,2,h);c.fillStyle='rgba(18,28,56,.35)';c.fillRect(x+7,0,3,h)}
  }else{
    // Fine grain of the vinyl.
    const r=seeded(7)
    for(let i=0;i<2600;i++){c.fillStyle=r()<.5?'rgba(80,48,18,.07)':'rgba(255,226,176,.07)';c.fillRect(r()*w,r()*h,1+r()*1.5,1+r()*1.5)}
  }
},true)
const rug=t=>picture(128,128,(c,w,h)=>{
  c.fillStyle=t.carpet;c.fillRect(0,0,w,h)
  const r=seeded(31),pale=t===tones.azul
  for(let i=0;i<2600;i++){c.fillStyle=r()<.5?'rgba(0,0,0,.2)':'rgba(255,255,255,.09)';c.fillRect(r()*w,r()*h,2,2)}
  if(pale)for(let y=0;y<h;y+=16)for(let x=0;x<w;x+=16){c.fillStyle='rgba(205,214,232,.5)';c.fillRect(x+(y%32?8:0),y,3,3)}
},true)

/** A stuffed box. Shape moves each point; it gets the point in -1 to 1. */
function pad(parent,material,[w,h,d],radius,[nx,ny,nz],at,lean=0,shape,{hide=[],scale=9}={}){
  const g=new T.BoxGeometry(1,1,1,nx+6,ny+6,nz+6),p=g.attributes.position,size=[w,h,d],n=[nx+6,ny+6,nz+6]
  const arc=[0,.293,.62,1]
  const v=new T.Vector3(),q=new T.Vector3(),tint=new Float32Array(p.count*3)
  for(let i=0;i<p.count;i++){
    v.fromBufferAttribute(p,i)
    const point=[v.x,v.y,v.z].map((c,k)=>{
      const cell=Math.round((c+.5)*n[k]),half=size[k]/2,r=min(radius,half)
      if(cell<=3)return -half+r*arc[cell]
      if(cell>=n[k]-3)return half-r*arc[n[k]-cell]
      return lerp(-half+r,half-r,(cell-3)/(n[k]-6))
    })
    const inner=point.map((c,k)=>T.MathUtils.clamp(c,-size[k]/2+min(radius,size[k]/2),size[k]/2-min(radius,size[k]/2)))
    q.set(point[0]-inner[0],point[1]-inner[1],point[2]-inner[2])
    const r=min(radius,...size.map(s=>s/2))
    if(q.lengthSq()>1e-12)q.setLength(min(q.length(),r)||r)
    // Points on the skin sit on the ball around the inner box.
    const face=[0,1,2].filter(k=>abs(abs(point[k])-size[k]/2)<1e-7)
    if(face.length&&q.lengthSq()>1e-12){
      q.set(point[0]-inner[0],point[1]-inner[1],point[2]-inner[2]).normalize()
      point.forEach((c,k)=>{point[k]=inner[k]+q.getComponent(k)*min(radius,size[k]/2)})
    }
    const [a,b,c,shade=1]=shape?shape(point,[point[0]/w*2,point[1]/h*2,point[2]/d*2]):point
    p.setXYZ(i,a,b,c)
    tint.set([shade,shade,shade],3*i)
  }
  // Sides that rest on something, by their place in the box: +x -x +y -y +z -z.
  const kept=g.groups.filter((_,k)=>!hide.includes(k)).flatMap(({start,count})=>Array.from(g.index.array.subarray(start,start+count)))
  g.setIndex(kept);g.clearGroups()
  g.deleteAttribute('uv');g.deleteAttribute('normal')
  if(material.vertexColors)g.setAttribute('color',new T.BufferAttribute(tint,3))
  const o=mergeVertices(g,1e-5)
  o.computeVertexNormals()
  const s=o.attributes.position,f=o.attributes.normal,uv=new Float32Array(s.count*2)
  for(let i=0;i<s.count;i++){
    const beside=abs(f.getX(i))>.75
    uv[2*i]=(beside?s.getZ(i):s.getX(i))*scale
    uv[2*i+1]=(beside?s.getY(i):s.getY(i)+s.getZ(i))*scale
  }
  o.setAttribute('uv',new T.BufferAttribute(uv,2))
  return mesh(parent,o,material,...at,lean)
}
// Rounded flutes across |x| < half, with a deep seam between two of them.
const flutes=(x,half,count,deep)=>{
  if(abs(x)>half)return 0
  const t=(x/half+1)/2*count
  return -deep*(1-abs(sin(t*PI))**.7)
}

// The seams of the flutes gather shadow.
const shadow=(dip,deep)=>1+.55*dip/deep
function chair(cabin,m,x){
  // The cushion rises at its front and at the sides, the middle is pleated.
  // Seams fall on the points of the grid, a centimetre apart.
  const raise=(x,half)=>.024*T.MathUtils.smoothstep(abs(x),half*.62,half*.94),slim=v=>1-.13*T.MathUtils.smoothstep(v,-.1,1)
  pad(cabin,m.seat,[.53,.17,.54],.055,[48,2,8],[x,.505,.045],.1,([a,b,c],[,v,w])=>{
    const dip=v>.3?flutes(a,.15,5,.015)*T.MathUtils.smoothstep(v,.3,1)*(1-T.MathUtils.smoothstep(-w,.86,1)):0
    if(v>.3)b+=dip+raise(a,.265)-.016*max(0,w)
    return [a,b,c-.018*(1-(a/.265)**2)*(w<-.5?1:0),shadow(dip,.015)]
  },{hide:[3]})
  // Backrest: narrower at the shoulders, wings at the sides.
  pad(cabin,m.seat,[.53,.62,.15],.055,[48,10,2],[x,.845,.375],.27,([a,b,c],[,v,w])=>{
    const on=T.MathUtils.smoothstep(-w,.3,1),dip=w<-.3?flutes(a,.15,5,.015)*(1-T.MathUtils.smoothstep(v,.7,.84))*on:0
    if(w<-.3)c-=dip+raise(a,.265)*(1-.5*max(0,v))*on
    return [a*slim(v),b-.018*(a/.265)**2*(v>.5?1:0),c,shadow(dip,.015)]
  },{hide:[4]})
  // Hard shell behind, with the map net, the base and the rails.
  pad(cabin,m.lid,[.43,.5,.03],.014,[4,4,1],[x,.83,.462],.27,([a,b,c],[,v])=>[a*slim(v),b,c])
  pad(cabin,m.trim,[.38,.2,.022],.01,[4,2,1],[x,.735,.452],.27)
  block(cabin,m.lid,.47,.09,.44,x,.41,.07,.02)
  for(const s of [-1,1])block(cabin,m.black,.03,.09,.5,x+s*.19,.345,.05,.006)
  // Head restraint: an oval pad on two chromed posts.
  pad(cabin,m.seat,[.27,.17,.1],.048,[10,6,3],[x,1.215,.478],.2,([a,b,c],[u,v])=>[a*(1-.1*max(0,v)),b-.02*u*u*(v>0?1:0),c+.012*u*u])
  for(const s of [-1,1])mesh(cabin,new T.CylinderGeometry(.0055,.0055,.12,10),m.chrome,x+s*.062,1.125,.466,.2)
  // Round recliner knob on the outside.
  mesh(cabin,new T.CylinderGeometry(.03,.034,.022,24),m.lid,x+sign(x)*.272,.545,.3,0,0,PI/2)
  // Folding arm rest between the seats.
  if(x>0)pad(cabin,m.seat,[.1,.075,.3],.03,[3,2,6],[x-.305,.735,.2],-.05)
}

function bench(cabin,m){
  // Two places of five flutes, and a plain strip in the middle.
  const wave=a=>flutes(abs(a)-.32,.2,5,.015)
  pad(cabin,m.seat,[1.22,.17,.52],.055,[111,2,7],[0,.5,1.0],.1,([a,b,c],[,v,w])=>{
    const dip=v>.3?wave(a)*T.MathUtils.smoothstep(v,.3,1)*(1-T.MathUtils.smoothstep(-w,.86,1)):0
    return [a,b+dip,c,shadow(dip,.015)]
  },{hide:[3]})
  pad(cabin,m.seat,[1.22,.56,.15],.055,[111,8,2],[0,.79,1.31],.36,([a,b,c],[,v,w])=>{
    const dip=w<-.3?wave(a)*(1-T.MathUtils.smoothstep(v,.72,.86))*T.MathUtils.smoothstep(-w,.3,1):0
    return [a*(1-.05*max(0,v)),b,c-dip,shadow(dip,.015)]
  },{hide:[4]})
  for(const x of [-.36,.36]){
    pad(cabin,m.seat,[.24,.13,.08],.038,[8,4,2],[x,1.08,1.435],.24,([a,b,c],[u,v])=>[a,b-.016*u*u*(v>0?1:0),c])
    for(const s of [-1,1])mesh(cabin,new T.CylinderGeometry(.005,.005,.07,8),m.chrome,x+s*.05,1.005,1.425,.2)
  }
  block(cabin,m.lid,1.28,.18,.06,0,.39,.78,.01,-.12)
  // Shelf under the rear screen, with its two loudspeakers.
  surface(cabin,m.rug,16,4,(u,v)=>{
    const x=lerp(-.7,.7,u)
    return [x,.955,lerp(1.4,1.735-.2*(x/.7)**2,v)]
  })
  block(cabin,m.rug,1.2,.5,.016,0,.7,1.46,.004,.3)
  for(const s of [-1,1])mesh(cabin,new T.CylinderGeometry(.065,.07,.012,28),m.black,s*.42,.962,1.56)
}

// Inner face of the doors: x at each height, under the sill of the glass.
const skin=[[.3,.7],[.4,.742],[.5,.768],[.62,.783],[.8,.779],[.88,.762],[.935,.74]]
// Just inside the outer panels: a dark sheet that shows through the seams.
const behind=[[.34,.77],[.4,.79],[.5,.825],[.6,.838],[.7,.843],[.8,.838],[.9,.795]]
function doors(cabin,m){
  for(const s of [-1,1])surface(cabin,m.black,1,12,(u,v)=>{
    const y=lerp(.34,.9,v)
    return [s*(curve(behind,y)-.03*(1-u)),y,lerp(-.8,1.02+.75*max(0,y-.55),u)]
  })
  for(const s of [-1,1])for(const [from,to,rear] of [[-.74,.235,false],[.29,1.13,true]]){
    const x=y=>curve(skin,y),long=to-from,mid=(from+to)/2
    // The rear edge of the back door follows the wheel arch.
    const end=y=>rear?to-.22*T.MathUtils.smoothstep(.62-y,0,.28):to
    const panel=(material,low,high,out,a,b,rows=10)=>surface(cabin,material,2,rows,(u,v)=>{
      const y=lerp(low,high,v),z=lerp(from+a,end(y)-b,u)
      return [s*(x(y)-out),y,z]
    })
    panel(m.lid,.32,.94,0,0,0,16)
    // Rounded cap along the glass.
    tube(cabin,m.trim,.015,[[s*.728,.934,max(from,-.64)],[s*.734,.939,mid],[s*.735,.936,to]],10,10)
    block(cabin,m.trim,.018,.012,min(long,.88),s*.739,.944,(max(from,-.645)+to)/2,.004)
    // Padded field with lying ribs, between two seams.
    const ribs=rear?9:10
    for(let i=0;i<ribs;i++){
      const y=.7+i*.021,t=x(y)-.004
      const g=new T.CapsuleGeometry(.0105,long-.1-.03,3,8)
      const rib=mesh(cabin,g,m.rib,s*t,y,mid-(rear?.012:0),PI/2)
      rib.scale.x=.62
    }
    // Map pocket with a carpeted foot.
    if(!rear)panel(m.trim,.42,.56,.02,.08,.12,4)
    panel(m.rug,.32,.42,.008,.02,.03,3)
    // Arm rest that sweeps up into the pull.
    const a=rear?.42:-.42,b=rear?.82:.12
    const rest=[[a,.725,.05],[a+.05,.672,.062],[a+.13,.64,.066],[(a+b)/2+.05,.628,.07],[b,.624,.062],[b+.05,.628,.03]]
    const arm=tube(cabin,m.trim,.021,rest.map(([z,y,out])=>[s*(x(y)-out),y,z]),22,10)
    arm.name='arm'
    for(const [z,y] of [[a,.725],[b+.04,.628]])block(cabin,m.trim,.055,.035,.05,s*(x(y)-.028),y,z,.014)
    // Latch in a chromed cup, winder and lock pin.
    block(cabin,m.chrome,.008,.042,.105,s*(x(.8)-.018),.815,a-.03,.003)
    block(cabin,m.black,.008,.03,.09,s*(x(.8)-.021),.815,a-.03,.003)
    block(cabin,m.chrome,.012,.012,.075,s*(x(.8)-.028),.817,a-.025,.004)
    const cz=rear?.66:-.2,cy=.59
    mesh(cabin,new T.CylinderGeometry(.024,.026,.016,24),m.chrome,s*(x(cy)-.012),cy,cz,0,0,PI/2)
    tube(cabin,m.chrome,.006,[[s*(x(cy)-.026),cy,cz],[s*(x(cy)-.034),cy+.03,cz+.05],[s*(x(cy)-.036),cy+.045,cz+.085]],8,8)
    mesh(cabin,new T.SphereGeometry(.014,14,10),m.black,s*(x(cy)-.05),cy+.047,cz+.087)
    mesh(cabin,new T.CylinderGeometry(.004,.004,.035,8),m.black,s*.738,.965,to-.05)
    if(!rear)mesh(cabin,new T.CylinderGeometry(.052,.056,.008,28),m.black,s*(x(.5)-.028),.49,-.62,0,0,PI/2)
  }
}

// Side view of the dash, from the screen over the pad to the lower edge.
// The foot of the screen, which bows forward in the middle.
const glassFoot=x=>-.885+.23*(x/.74)**2,lift=(x,z)=>.046*(1-(x/.76)**2)*T.MathUtils.smoothstep(-z,.62,.88)
const pad3=[[-.93,.935],[-.84,.946],[-.7,.944],[-.6,.932],[-.545,.915],[-.52,.893],[-.512,.862],[-.516,.832],[-.522,.812]]
function dashboard(cabin,m,wheel){
  const wide=.755
  // It curves away from the passengers at both ends.
  const bend=x=>-.05*T.MathUtils.smoothstep(abs(x),.5,.76)
  const lay=(material,line,from,to,parts=36)=>loft(cabin,material,Array.from({length:parts+1},(_,i)=>{
    const x=lerp(from,to,i/parts)
    return line.map(([z,y])=>[x,y+(material===m.dash?lift(x,z):0),max(z,glassFoot(x))+bend(x)*(z>-.8?1:0)])
  }),{closed:false,crease:.55})
  // The pad drops behind the clocks and leaves their panel free.
  const well=[[-.93,.935],[-.84,.946],[-.7,.944],[-.62,.93],[-.606,.82],[-.56,.81],[-.54,.811],[-.53,.8115],[-.522,.812]]
  lay(m.dash,pad3,-wide,wheel-.205,8)
  lay(m.dash,well,wheel-.205,wheel+.205,16)
  lay(m.dash,pad3,wheel+.205,wide,30)
  lay(m.wood,[[-.522,.812],[-.515,.81],[-.515,.775],[-.522,.773]],-.12,wide,28)
  lay(m.wood,[[-.522,.812],[-.515,.81],[-.515,.775],[-.522,.773]],-wide,-.6,6)
  lay(m.dash,[[-.522,.812],[-.519,.811],[-.519,.774],[-.522,.773]],-.6,-.12,14)
  lay(m.dash,[[-.522,.773],[-.515,.768],[-.525,.725],[-.56,.7]],-wide,wide)
  lay(m.trim,[[-.56,.7],[-.55,.69],[-.6,.62],[-.72,.58],[-.95,.56]],-wide,wide)
  for(const s of [-1,1])loft(cabin,m.dash,[[...pad3,[-.56,.7]].map(([z,y])=>[s*wide,y,max(z,glassFoot(wide))+bend(wide)*(z>-.8?1:0)]),[...pad3,[-.56,.7]].map(()=>[s*wide,.8,-.62])],{closed:false})
  // Dark apron from the pad down to the wall of the engine bay.
  loft(cabin,m.black,[[.936,.004],[.92,-.04],[.84,-.075]].map(([y,z])=>Array.from({length:17},(_,i)=>{
    const x=lerp(-.74,.74,i/16)
    return [x,y+lift(x,-.9),glassFoot(x)+z]
  })),{closed:false})
  // Glove box lid, its lock and the seam of the padded top.
  lay(m.dash,[[-.53,.9],[-.506,.89],[-.5,.862],[-.502,.826],[-.52,.82]],.19,.57,14)
  block(cabin,m.black,.07,.02,.008,.38,.793,-.511,.003)
  block(cabin,m.chrome,.05,.009,.008,.38,.794,-.507,.003)
  // Hood of the clocks, open towards the driver.
  const bow=(half,top,z,low)=>{
    const line=[]
    for(let i=0;i<=26;i++){
      const a=PI*(1-i/26),c=cos(a),n=sin(a)
      line.push([wheel+half*sign(c)*abs(c)**.42,low+(top-low)*n**.5,z])
    }
    return line
  }
  loft(cabin,m.dash,[bow(.2,.95,-.8,.9),bow(.215,.976,-.66,.86),bow(.216,.977,-.53,.825),bow(.212,.973,-.505,.822),bow(.2,.96,-.5,.826),bow(.195,.955,-.52,.826),bow(.19,.948,-.585,.83)],{closed:false,crease:.8})
  block(cabin,m.dash,.42,.03,.1,wheel,.812,-.545,.008,-.1)
  block(cabin,m.black,.39,.13,.006,wheel,.886,-.592,.002,-.1)
  // Round vents: two in the middle and one at each end.
  for(const [x,r] of [[-.068,.044],[.06,.044],[.655,.04],[-.665,.036]]){
    const vent=group(cabin,x,.866,-.508+bend(x)+(abs(x)>.5?.012:0),-.05,abs(x)>.5?sign(x)*.2:0)
    mesh(vent,new T.TorusGeometry(r,.0052,10,40),m.metal)
    mesh(vent,new T.CylinderGeometry(r,r*.8,.05,32,1,true),m.black,0,0,-.024,PI/2)
    mesh(vent,new T.CircleGeometry(r*.82,28),m.black,0,0,-.045)
    mesh(vent,new T.TorusGeometry(r*.72,.0026,6,32),m.gloss,0,0,-.012)
    for(let i=0;i<3;i++)block(vent,m.gloss,r*1.4,.0035,.012,0,0,-.014,.001,0,0,i*PI/3)
    mesh(vent,new T.SphereGeometry(.007,12,8),m.gloss,0,0,-.008)
  }
  // Sliding levers of the air under the middle vents.
  block(cabin,m.black,.13,.009,.006,.0,.792,-.512,.002)
  block(cabin,m.chrome,.062,.006,.008,-.02,.7935,-.508,.002)
  // Light switch, ignition and the stalk.
  const left=group(cabin,wheel-.215,.792,-.505)
  mesh(left,new T.CylinderGeometry(.021,.023,.02,28),m.gloss,0,0,0,PI/2)
  block(left,m.gloss,.008,.034,.014,0,0,.012,.003)
  mesh(cabin,new T.CylinderGeometry(.017,.019,.016,28),m.chrome,wheel+.215,.79,-.508,PI/2)
  block(cabin,m.black,.003,.013,.004,wheel+.215,.79,-.499)
  tube(cabin,m.black,.0055,[[wheel-.03,.812,-.47],[wheel-.12,.83,-.462],[wheel-.17,.838,-.455]],8,8)
  mesh(cabin,new T.CylinderGeometry(.036,.042,.12,24),m.black,wheel,.805,-.5,PI/2-.36)
  // Demister slots along the glass.
  for(const s of [-1,1])block(cabin,m.black,.5,.004,.014,s*.3,.976,-.8,.001,0,s*-.19)
}

function console(cabin,m){
  // Stack: cheeks in the colour of the dash and a face in wood.
  const front=[[.775,-.5],[.7,-.452],[.6,-.385],[.545,-.335],[.528,-.29],[.522,.0],[.52,.235]]
  const cheek=.094
  const face=(material,a,b,half,lift)=>loft(cabin,material,[-1,1].map(s=>front.slice(a,b).map(([y,z],i)=>{
    const deep=i+a<4?1:0
    return [s*half,y+lift*(1-deep*.45),z+lift*deep]
  })),{closed:false,crease:.6})
  loft(cabin,m.dash,[-1,-.86,.86,1].map(k=>front.map(([y,z],i)=>[k*cheek,y-(abs(k)===1?.008:0),z-(abs(k)===1&&i<4?.008:0)])),{closed:false,crease:.9})
  for(const s of [-1,1])loft(cabin,m.dash,[front.map(([y,z])=>[s*cheek,y-.008,z-(z<-.33?.008:0)]),front.map(([y,z])=>[s*(cheek+.012),.3,min(z,.235)-(y>.6?.12:0)])],{closed:false})
  face(m.wood,0,4,.073,.003)
  face(m.wood,4,7,.073,.003)
  const slope=Math.atan2(.23,.165)-PI/2
  // Everything on the face lies in its slope: t runs from top to foot.
  const on=(t,x=0,out=.004)=>{
    const y=lerp(.775,.545,t),z=lerp(-.5,-.335,t)
    return group(cabin,x,y+out*.58,z+out*.81,slope)
  }
  const row=on(.1)
  block(row,m.black,.142,.034,.006,0,0,0,.002)
  for(let i=0;i<5;i++){
    block(row,m.gloss,.02,.026,.007,-.054+i*.027,0,.003,.002,i%2?.1:-.1)
    block(row,m.mark,.007,.002,.001,-.054+i*.027,.006,.0072)
  }
  for(let i=0;i<3;i++){
    const knob=on(.33,-.046+i*.046)
    mesh(knob,new T.CylinderGeometry(.0205,.0205,.004,28),m.black,0,0,0,PI/2)
    mesh(knob,new T.CylinderGeometry(.0145,.0165,.016,24),m.gloss,0,0,.009,PI/2)
    block(knob,m.gloss,.006,.03,.009,0,0,.018,.002,0,0,(i-1)*.7)
    block(knob,m.mark,.0015,.011,.001,-sin((i-1)*.7)*.008,cos((i-1)*.7)*.008,.0228,0,0,0,(i-1)*.7)
  }
  const radio=on(.57)
  block(radio,m.gloss,.142,.046,.008,0,0,0,.002)
  block(radio,m.lit,.07,.013,.002,0,.009,.0045)
  for(let i=0;i<5;i++)block(radio,m.metal,.0115,.007,.004,-.028+i*.014,-.012,.005,.001)
  for(const s of [-1,1]){
    mesh(radio,new T.CylinderGeometry(.0095,.0105,.014,20),m.metal,s*.057,0,.01,PI/2)
    mesh(radio,new T.CylinderGeometry(.013,.013,.004,20),m.black,s*.057,0,.004,PI/2)
  }
  const tray=on(.84)
  block(tray,m.black,.13,.042,.004,0,0,0,.002)
  block(tray,m.wood,.124,.036,.004,0,0,.002,.002)
  block(tray,m.chrome,.03,.004,.005,0,.011,.005,.001)
  // Gaiter, hazard switch and window switches on the level part.
  const y=.526
  block(cabin,m.gloss,.108,.007,.15,0,y,-.12,.003)
  for(const [r,h] of [[.046,.006],[.041,.014],[.034,.023],[.028,.033],[.022,.043]])mesh(cabin,new T.CylinderGeometry(r*.86,r,.012,24),m.black,0,y+h,-.12)
  block(cabin,m.hazard,.019,.009,.026,0,y+.002,.03,.002)
  for(const s of [-1,1])for(const z of [.075,.115])block(cabin,m.gloss,.024,.009,.03,s*.032,y+.001,z,.002)
  mesh(cabin,new T.CylinderGeometry(.012,.012,.004,20),m.metal,0,y+.003,.095)
  block(cabin,m.black,.12,.006,.075,0,y-.001,.19,.002)
  // Tunnel under the carpet, back to the bench.
  loft(cabin,m.rug,[[-1.02,.62],[-.6,.55],[-.2,.47],[.25,.45],[.8,.42]].map(([z,top])=>[[-.2,.3,z],[-.15,top-.04,z],[-.1,top,z],[.1,top,z],[.15,top-.04,z],[.2,.3,z]]),{closed:false})
}

function floorAndPillars(cabin,m){
  // Dark sheets under the bonnet and the boot lid, for their seams.
  block(cabin,m.black,1.34,.01,.9,0,.73,-1.42)
  block(cabin,m.black,1.36,.01,.6,0,.73,2.06)
  // Carpet, foot wells and the wall to the engine.
  loft(cabin,m.rug,[[-.9,.84],[-.94,.8],[-.95,.6],[-.9,.4],[-.76,.325],[.7,.315],[.78,.33]].map(([z,y])=>[-.74,-.35,0,.35,.74].map(x=>[x,y,z])),{closed:false})
  for(const s of [-1,1]){
    // Under the corner where the cowl, the wing and the door meet.
    surface(cabin,m.black,1,1,(u,v)=>[s*lerp(.5,.745,u),.88,lerp(-.94,-.69,v)])
    // Sides of the foot wells, up to the dash and beside the bench.
    surface(cabin,m.rug,3,4,(u,v)=>[s*lerp(.735,.752,v),lerp(.31,.8,v),lerp(-.95,-.62,u)])
    // Beside the bench the lining steps in to clear the wheel.
    for(const [material,out] of [[m.lid,0],[m.black,.008]])surface(cabin,material,8,6,(u,v)=>{
      const y=lerp(.31,.95,v),z=lerp(.94,1.56,u)
      return [s*(lerp(curve(skin,y),curve([[.31,.605],[.7,.615],[.95,.735]],y),T.MathUtils.smoothstep(z,.94,1.12))+out),y,z]
    })
    block(cabin,m.trim,.05,.035,1.6,s*.73,.345,.14,.01)
    block(cabin,m.rubber,.34,.008,.42,s*.42,.33,-.48,.003)
    block(cabin,m.rubber,.34,.008,.3,s*.42,.33,.62,.003)
  }
  // Under the bench and behind it, over the axle.
  loft(cabin,m.black,[[.76,.32],[.8,.385],[1.4,.4],[1.6,.9]].map(([z,y])=>[-.62,.62].map(x=>[x,y,z])),{closed:false})
  // Pedals: clutch, brake and the long throttle, plus the parking brake.
  for(const [x,w,h,yy] of [[-.45,.06,.05,.43],[-.33,.07,.05,.43],[-.235,.045,.13,.4],[-.62,.055,.045,.52]]){
    block(cabin,m.black,w,h,.014,x,yy,-.7,.004,-.6)
    tube(cabin,m.metal,.006,[[x,yy+.01,-.715],[x,yy+.12,-.79],[x,.68,-.8]],6,6)
  }
  for(const s of [-1,1]){
    // Lining of the screen posts, the middle posts and the wide rear ones.
    const strip=(material,a,b,w1,w2,out=0)=>loft(cabin,material,[a,b].map(([x,y,z],i)=>{
      const w=(i?w2:w1)/2
      return [[s*x,y,z-w],[s*(x-out),y,z-w*.7],[s*(x-out),y,z+w*.7],[s*x,y,z+w]]
    }),{closed:false,crease:1})
    strip(m.black,[.755,.94,.262],[.65,1.33,.268],.06,.05,.004)
    strip(m.trim,[.75,.94,.262],[.655,1.338,.268],.105,.085,.014)
    strip(m.trim,[.775,.34,.262],[.765,.95,.262],.1,.105,.012)
    // Between the screen and the front door, and behind the rear door.
    const facing=(rows,bulge)=>loft(cabin,m.trim,rows.map(([y,xa,za,xb,zb])=>[
      [s*xa,y,za],[s*(lerp(xa,xb,.3)-bulge),y,lerp(za,zb,.3)],[s*(lerp(xa,xb,.75)-bulge),y,lerp(za,zb,.75)],[s*xb,y,zb]]),{closed:false,crease:1})
facing([[.965,-.46],[1.03,-.462],[1.11,-.415],[1.19,-.357],[1.27,-.275],[1.345,-.235]].map(([y,z])=>[y,.705-.33*(y-.95),y-1.585,.746-.255*(y-.95),z]),.008)
    facing([[.93,.742,1.0,.7,1.6],[1.03,.722,1.17,.695,1.497],[1.11,.7,1.12,.668,1.407],[1.19,.675,1.063,.633,1.317],[1.27,.648,.99,.606,1.228],[1.352,.605,.93,.57,1.16]],.012)
    // Rail over the doors, from the lining to the frames of the glass.
    loft(cabin,m.trim,Array.from({length:9},(_,i)=>{
      const z=lerp(-.285,1.0,i/8),y=curve([[-.405,1.32],[-.3,1.337],[-.2,1.348],[.1,1.365],[.4,1.369],[.7,1.363],[1,1.345],[1.2,1.326]],z)
      return [[s*.6,y+.004,z],[s*.622,y-.012,z],[s*.634,1.322,z],[s*.642,1.314,z]]
    }),{closed:false,crease:1})
    // Belt with its reel high on the post and the tongue at the hip.
    block(cabin,m.black,.012,.03,.045,s*.672,1.2,.262,.004,0,0,s*.24)
    const belt=surface(cabin,m.belt,1,10,(u,v)=>[s*(lerp(.668,.742,v)-.006),lerp(1.19,.42,v),.245+.036*u+.05*v])
    belt.name='belt'
    // Grab handle over each door and the coat hook.
    for(const z of s<0?[.72]:[-.05,.72])tube(cabin,m.trim,.0085,[[s*.605,1.352,z-.1],[s*.588,1.325,z-.075],[s*.588,1.325,z+.075],[s*.605,1.352,z+.1]],12,8)
    // Sun visor against the roof.
    pad(cabin,m.roof,[.4,.018,.15],.0085,[4,1,2],[s*.26,1.354,-.215],.12)
    tube(cabin,m.chrome,.004,[[s*.44,1.35,-.285],[s*.1,1.354,-.29]],2,6)
  }
  headLining(cabin,m.roof,.62,[[-.385,1.362],[-.27,1.38],[-.2,1.388],[.1,1.405],[.4,1.409],[.7,1.403],[1,1.385],[1.2,1.366]],x=>.105*x*x,.13)
  // Lamp in the middle of the lining.
  block(cabin,m.metal,.09,.012,.05,0,1.4,.3,.004)
  block(cabin,m.mark,.07,.012,.034,0,1.396,.3,.004)
}

/** Clocks of the W123: fuel, temperature and oil, the speed, the revs. */
export function w123Clocks({width,height,top,revs,dials:[rev,speed]},redline){
  const px=1536/width
  return canvasMap(1536,Math.round(height*px),(c,w,h)=>{
    const X=x=>w/2+x*px,Y=y=>h/2-y*px,ink='#f3f1e8'
    c.fillStyle='#0a0b0c';c.fillRect(0,0,w,h)
    c.textAlign='center';c.textBaseline='middle'
    const plate=(x,y,r)=>{
      c.fillStyle='#101113';c.beginPath();c.arc(X(x),Y(y),r*px,0,7);c.fill()
      c.strokeStyle='#3b3d40';c.lineWidth=.0011*px;c.stroke()
    }
    const dial=([x,y,r],steps,small,label,unit,hot)=>{
      const R=r*px,angle=t=>(-.75+1.5*t)*PI
      plate(x,y,r*1.06)
      c.save();c.translate(X(x),Y(y))
      if(hot<1){c.strokeStyle='#c9301c';c.lineWidth=R*.07;c.beginPath();c.arc(0,0,R*.95,angle(hot)-PI/2,angle(1)-PI/2);c.stroke()}
      for(let i=0;i<=steps*small;i++){
        const a=angle(i/steps/small),big=i%small===0,wide=R*(big?.042:.018)
        c.save();c.rotate(a);c.fillStyle=ink;c.fillRect(-wide/2,-R,wide,R*(big?.17:.1));c.restore()
        if(!big)continue
        c.fillStyle=ink;c.font=`${R*.19}px Arial, sans-serif`
        c.fillText(label(i/small),sin(a)*R*.67,-cos(a)*R*.67)
      }
      c.fillStyle='#c8c7c0';c.font=`${R*.13}px Arial, sans-serif`;c.fillText(unit,0,R*.42)
      c.restore()
    }
    dial(speed,top/20,2,i=>i*20,'km/h',1)
    c.fillStyle='#ece9df';c.fillRect(X(speed[0]-.011),Y(speed[1]-.0305),.022*px,.0062*px)
    c.fillStyle='#17181a';c.font=`bold ${.0055*px}px Arial, sans-serif`;c.fillText('300 123',X(speed[0]),Y(speed[1]-.0337))
    dial(rev,revs/1000,2,i=>i,'x1000/min',redline/revs)
    // The left clock holds three gauges, one on each side and one below.
    const x=-rev[0],r=rev[2]
    plate(x,rev[1],r*1.06)
    for(const [turn,name,ends] of [[PI,'°C','40 120'],[0,'bar','0 3'],[PI/2,'D','R 1/1']]){
      c.save();c.translate(X(x)+cos(turn)*r*px*.3,Y(rev[1])+sin(turn)*r*px*.3)
      const R=r*px*.62
      c.strokeStyle=ink;c.lineWidth=R*.05;c.beginPath();c.arc(0,0,R,turn-.8,turn+.8);c.stroke()
      for(let i=0;i<=4;i++){
        const a=turn-.8+i*.4
        c.beginPath();c.moveTo(cos(a)*R,sin(a)*R);c.lineTo(cos(a)*R*.82,sin(a)*R*.82);c.stroke()
      }
      c.strokeStyle='#f0702c';c.lineWidth=R*.055;c.beginPath();c.moveTo(0,0);c.lineTo(cos(turn+.12)*R*.88,sin(turn+.12)*R*.88);c.stroke()
      c.fillStyle=ink;c.font=`${R*.24}px Arial, sans-serif`;c.fillText(name,cos(turn)*R*.52,sin(turn)*R*.52-R*.2)
      c.restore()
    }
    const lamps=['#1f6a35','#7a1c14','#7a4a10','#1c417d','#7a1c14','#7a4a10','#1f6a35']
    lamps.forEach((tone,i)=>{c.fillStyle=tone;c.fillRect(X(-.045+.015*i-.004),Y(-.0585),.008*px,.0042*px)})
  })
}

/** Everything that the source model lacks or that we draw better. */
export function furnishW123(groups,make,entry){
  exteriorTrim(groups,make)
  const kind=entry.cabin||'beige',t=tones[kind],cabin=group(groups.interior)
  const matt=(name,color,roughness,extra)=>new T.MeshStandardMaterial({name:'Car w123 '+name,color,roughness,side:T.DoubleSide,...extra})
  const grain=wood(),weave=cloth(kind,t),pile=rug(t)
  const m={
    seat:matt('seats',weave?0xffffff:t.seat,kind==='azul'?.93:.56,{map:weave,vertexColors:true}),rib:matt('ribs',t.seat,.7),trim:matt('trim',t.trim,.62),lid:matt('lid',t.lid,.7),
    rug:matt('carpet',pile?0xffffff:t.carpet,.98,{map:pile}),dash:matt('dash',t.dash,.66),roof:matt('roof',t.roof,.95),
    wood:matt('wood',grain?0xffffff:0x6b3418,.4,{map:grain}),black:matt('black',0x0d0d0f,.72),gloss:matt('gloss',0x141416,.34),rubber:matt('rubber',0x161617,.9),
    chrome:matt('bright',0xc6c8cb,.2,{metalness:.88}),metal:matt('metal',0x9a9da1,.34,{metalness:.7}),belt:matt('belt',0x17171a,.85),
    mark:matt('mark',0xeeece2,.6),hazard:matt('hazard',0xb3170f,.4),lit:matt('radio',0x7f9b5a,.5,{emissive:0x5c8a35,emissiveIntensity:.35})
  }
  const wheel=-.36
  dashboard(cabin,m,wheel)
  console(cabin,m)
  chair(cabin,m,wheel)
  chair(cabin,m,-wheel)
  bench(cabin,m)
  doors(cabin,m)
  floorAndPillars(cabin,m)
  // The lofts carry no texture coordinates. Lay the wood and the pile on them.
  cabin.updateWorldMatrix(true,true)
  cabin.traverse(o=>{
    if(!o.isMesh||(o.material!==m.wood&&o.material!==m.rug))return
    const p=o.geometry.attributes.position,uv=o.geometry.attributes.uv,n=o.geometry.attributes.normal,v=new T.Vector3(),k=o.material===m.rug?4:1
    for(let i=0;i<p.count;i++){
      v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld)
      if(k===4)uv.setXY(i,(abs(n.getX(i))>.7?v.z:v.x)*4,(abs(n.getX(i))>.7?v.y:v.y+v.z)*4)
      else if(v.y>.7&&v.z<-.505)uv.setXY(i,v.x*1.6,v.y*3)
      else uv.setXY(i,(v.z-v.y)*2,v.x*4)
    }
  })
  batch(cabin)
  for(const o of cabin.children){
    o.name='interior '+o.material.name
    o.castShadow=o.receiveShadow=true
  }
  // Seen from outside only: the cockpit has a live mirror and a moving lever.
  const away=groups.retrovisor=new T.Group()
  away.name='retrovisor'
  pad(away,m.black,[.22,.065,.03],.013,[3,2,1],[0,1.3,-.35],.08)
  mesh(away,new T.PlaneGeometry(.2,.05),m.chrome,0,1.299,-.333,.08)
  tube(away,m.black,.006,[[0,1.325,-.36],[0,1.36,-.35]],2,8)
  tube(away,m.metal,.006,[[0,.54,-.12],[0,.68,-.12]],2,8)
  mesh(away,new T.SphereGeometry(.024,20,14),m.gloss,0,.69,-.12)
  batch(away)
}

/** Four broad arms around a deep pad, as fitted before the air bag. */
export function w123Wheel(part,{skin,pad:cover,metal}){
  const shape=new T.Shape(),arms=[]
  // One quarter at a time: the arms leave the pad at its corners.
  const right=[[.0,.05],[.075,.05],[.112,.046],[.168,.058],[.173,.028],[.118,.012],[.086,-.004],[.082,-.022],[.1,-.05],[.139,-.103],[.117,-.127],[.072,-.082],[.04,-.066],[0,-.066]]
  arms.push(...right,...right.slice(1,-1).reverse().map(([x,y])=>[-x,y]))
  arms.forEach(([x,y],i)=>shape[i?'lineTo':'moveTo'](x,y))
  shape.closePath()
  const plate=new T.ExtrudeGeometry(shape,{depth:.006,bevelEnabled:true,bevelThickness:.006,bevelSize:.005,bevelSegments:3})
  // The pad sits proud of the rim's plane and the arms fall back to it.
  const p=plate.attributes.position
  for(let i=0;i<p.count;i++)p.setZ(i,p.getZ(i)-.012-.02*(hypot(p.getX(i),p.getY(i))/.17)**2+.012)
  plate.computeVertexNormals()
  mesh(part,plate,cover)
  pad(part,cover,[.158,.106,.05],.02,[4,3,1],[0,-.006,-.012],0,([a,b,c],[,v])=>[a*(1-.06*max(0,-v)),b,c])
  star(part,metal,.0205,0,-.004,.0155,0,.0036)
  // Stitched grip along the rim.
  for(let i=0;i<48;i++){
    const a=i/48*PI*2,o=group(part,0,0,0,0,0,a)
    mesh(o,new T.TorusGeometry(.0148,.0006,3,8),skin,.1755,0,0,PI/2)
  }
}
