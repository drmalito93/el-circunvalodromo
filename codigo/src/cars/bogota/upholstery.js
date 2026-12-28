import * as T from 'three'
import {mergeVertices} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {group,mesh,block,tube,surface,canvasMap,seeded} from '../dacia1300/cabParts.js'

// Parts for the cabins that we draw ourselves. Metres, in the car's own frame:
// x to the right, y up from the road and z back from the middle of the axles.
const ease=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)}

/** Cloth and vinyl with a weave, so big plain surfaces catch some light. */
export function weave(base,flecks=[],size=192){
  if(typeof document==='undefined')return null
  const map=canvasMap(size,size,(c,w,h)=>{
    const random=seeded(1991)
    c.fillStyle=base;c.fillRect(0,0,w,h)
    for(let y=0;y<h;y+=3)for(let x=0;x<w;x+=3){
      c.fillStyle=(x+y)/3%2?`rgba(255,255,255,${.015+random()*.04})`:`rgba(0,0,0,${.05+random()*.1})`
      c.fillRect(x,y,3,2)
    }
    for(const [colour,count,length] of flecks)for(let i=0;i<count;i++){
      c.fillStyle=colour;c.fillRect(Math.floor(random()*w/3)*3,Math.floor(random()*h/3)*3,3*(1+Math.floor(random()*length)),3)
    }
  })
  map.wrapS=map.wrapT=T.RepeatWrapping
  return map
}

/** One material per finish; the names keep them apart when parts are batched. */
export function finishes(list){
  return Object.fromEntries(Object.entries(list).map(([name,o])=>[name,new T.MeshStandardMaterial({name:'Car trim '+name,side:T.DoubleSide,roughness:.8,...o})]))
}

/** Stuffed cushion. Its top can carry side bolsters and stitched channels. */
export function pad(parent,mat,[w,h,d],{r=.04,bolster=0,channels=0,cross=0,crown=.008,inner=.6,wrap=0}={},...at){
  const across=channels?channels*6:20,raw=new T.BoxGeometry(w,h,d,across,5,cross?cross*5:14)
  raw.deleteAttribute('normal');raw.deleteAttribute('uv')
  const g=mergeVertices(raw,1e-5),p=g.attributes.position,uv=new Float32Array(p.count*2),half=[w/2,h/2,d/2]
  for(let i=0;i<p.count;i++){
    const q=[p.getX(i),p.getY(i),p.getZ(i)],k=q.map((v,j)=>Math.min(half[j]-r,Math.max(r-half[j],v)))
    const e=q.map((v,j)=>v-k[j]),n=Math.hypot(...e)||1
    const a=q[0]/half[0],b=q[2]/half[2],top=q[1]>0?q[1]/half[1]:0
    let lift=top*(crown*(1-a*a)*(1-b*b)+bolster*ease((Math.abs(a)-inner)/(1-inner)*1.7))
    // Seams between the channels, only on the flat between the bolsters.
    const middle=top*ease((bolster?inner:.93)*1.02-Math.abs(a)>0?1:0)
    if(channels)lift-=middle*.009*Math.pow(Math.abs(Math.cos(a*channels*Math.PI/2/(bolster?inner:1))),10)
    if(cross)lift-=middle*.009*Math.pow(Math.abs(Math.cos(b*cross*Math.PI/2)),10)
    p.setXYZ(i,k[0]+e[0]/n*Math.min(n,r),k[1]+e[1]/n*Math.min(n,r)+lift,k[2]+e[2]/n*Math.min(n,r)-wrap*a*a*top)
    uv[i*2]=q[0]*5;uv[i*2+1]=(q[2]+q[1])*5
  }
  g.setAttribute('uv',new T.BufferAttribute(uv,2))
  g.computeVertexNormals()
  return mesh(parent,g,mat,...at)
}

// Smooth line through [z, y] points; a third number is the corner radius.
function outline(points,steps=5){
  const out=[]
  points.forEach(([z,y,r=0],i)=>{
    const a=points[i-1],b=points[i+1]
    if(!r||!a||!b)return out.push([z,y])
    const la=Math.hypot(a[0]-z,a[1]-y),lb=Math.hypot(b[0]-z,b[1]-y),d=Math.min(r,la*.49,lb*.49)
    const p=[z+(a[0]-z)/la*d,y+(a[1]-y)/la*d],q=[z+(b[0]-z)/lb*d,y+(b[1]-y)/lb*d]
    for(let k=0;k<=steps;k++){
      const t=k/steps
      out.push([0,1].map(j=>(1-t)**2*p[j]+2*t*(1-t)*[z,y][j]+t*t*q[j]))
    }
  })
  return out
}
/** Carry a [z, y] profile across the car. bow moves the ends forward. */
export function beam(parent,mat,points,from,to,{bow=0,ends=true,scale=4,tuck}={}){
  const line=outline(points),n=24
  const o=surface(parent,mat,n,line.length-1,(u,v,i,j)=>{
    // The front corners draw in, to stay behind a curved screen.
    const near=tuck?Math.min(1,Math.max(0,(tuck[0]-line[j][0])/(tuck[0]-tuck[1]))):0
    const x=(from+(to-from)*u)*(1-.34*near**1.5)
    return [x,line[j][1],line[j][0]-bow*Math.abs(2*u-1)**4]
  })
  const uv=o.geometry.attributes.uv,at=o.geometry.attributes.position
  for(let i=0;i<uv.count;i++)uv.setXY(i,at.getX(i)*scale,(at.getY(i)+at.getZ(i))*scale)
  if(ends){
    const s=new T.Shape(line.map(([z,y])=>new T.Vector2(z,y)))
    for(const x of [from,to])mesh(parent,new T.ShapeGeometry(s),mat,x,0,-bow,0,-Math.PI/2)
  }
  return o
}

/** The hood over the dials: a frame of any outline, deeper at the top. */
export function hood(parent,mat,{x,y,z,width,height,wall=.016,depth=.13,tilt=0,rake=.05,round=.4,below=.6}){
  const ring=(w,h)=>{
    const s=[]
    for(let i=0;i<48;i++){
      const a=i/48*2*Math.PI,c=Math.cos(a),q=Math.sin(a),n=2/(2+4*(1-round))
      s.push(new T.Vector2(Math.sign(c)*Math.abs(c)**n*w/2,Math.sign(q)*Math.abs(q)**n*h/2*(q<0?below+.4*(1-below):1)))
    }
    return s
  }
  const s=new T.Shape(ring(width+2*wall,height+2*wall))
  s.holes.push(new T.Path(ring(width,height).reverse()))
  const g=new T.ExtrudeGeometry(s,{depth,steps:3,bevelEnabled:true,bevelSize:wall*.38,bevelThickness:wall*.45,bevelSegments:3})
  const p=g.attributes.position
  // The lip leans over the dials.
  for(let i=0;i<p.count;i++)p.setZ(i,p.getZ(i)-depth+Math.max(-.5,p.getY(i)/height)*rake*(p.getZ(i)/depth))
  g.computeVertexNormals()
  return mesh(parent,g,mat,x,y,z,tilt)
}

export function roundVent(parent,frame,dark,x,y,z,r=.034,tilt=0){
  const o=group(parent,x,y,z,tilt)
  mesh(o,new T.TorusGeometry(r,r*.13,8,32),frame)
  mesh(o,new T.CircleGeometry(r,28),dark,0,0,-.012)
  for(let i=-2;i<3;i++)block(o,frame,2*Math.sqrt(r*r-(i*r*.36)**2)*.96,.0022,.012,0,i*r*.36,-.005,0,.5)
  block(o,frame,.004,r*1.9,.006,0,0,-.002)
}
export function ventSlats(parent,frame,dark,x,y,z,w,h,tilt=0,slats=5){
  const o=group(parent,x,y,z,tilt)
  block(o,dark,w,h,.004,0,0,-.012)
  for(const s of [-1,1]){
    block(o,frame,w+.01,.005,.016,0,s*h/2,-.004,.0015)
    block(o,frame,.005,h,.016,s*w/2,0,-.004,.0015)
  }
  for(let i=0;i<slats;i++)block(o,frame,w,.0024,.014,0,h*((i+.5)/slats-.5),-.005,0,.45)
  block(o,frame,.005,h*.9,.006,0,0,.001)
}
export function knob(parent,mat,cap,x,y,z,r=.012,deep=.016,tilt=0){
  const o=group(parent,x,y,z,tilt)
  mesh(o,new T.CylinderGeometry(r*.9,r,deep,20),mat,0,0,deep/2,Math.PI/2)
  if(cap)mesh(o,new T.CylinderGeometry(r*.55,r*.55,.0015,20),cap,0,0,deep+.0006,Math.PI/2)
  for(let i=0;i<10;i++)block(o,mat,r*.18,r*.18,deep*.8,r*Math.cos(i*Math.PI/5),r*Math.sin(i*Math.PI/5),deep*.42,0,0,0,i*Math.PI/5)
}
/** Period radio: two knobs, a lit scale and five keys. */
export function radio(parent,m,x,y,z,tilt=0,face='#d8c79a'){
  const o=group(parent,x,y,z,tilt)
  block(o,m.black,.182,.052,.016,0,0,-.004,.003)
  const map=typeof document==='undefined'?null:canvasMap(512,96,(c,w,h)=>{
    c.fillStyle='#0d0e10';c.fillRect(0,0,w,h);c.fillStyle=face
    c.font='bold 24px Arial, sans-serif';c.textAlign='center'
    '88 92 96 100 104 108'.split(' ').forEach((t,i)=>c.fillText(t,50+i*82,34))
    '53 60 70 90 120 160'.split(' ').forEach((t,i)=>c.fillText(t,50+i*82,84))
    for(let i=0;i<42;i++)c.fillRect(46+i*10.2,44,2,i%4?8:14)
    c.fillStyle='#e0452a';c.fillRect(300,8,5,80)
  })
  mesh(o,new T.PlaneGeometry(.108,.021),new T.MeshStandardMaterial({name:'Car trim radio',map,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.18,roughness:.4}),0,.009,.0045)
  for(let i=0;i<5;i++)block(o,m.metal,.018,.007,.007,(i-2)*.0215,-.014,.005,.0015)
  for(const s of [-1,1])knob(o,m.black,m.metal,s*.073,0,.004,.0125,.015)
}

/** Seat with cushion, back, side panels and, on newer cars, a head rest. */
export function seat(parent,m,{x,z,y,wide=.5,back=.56,lean=.26,bolster=.03,channels=0,cross=0,rest=false,face=m.cloth,side=m.vinyl}){
  const o=group(parent,x,y,z)
  pad(o,side,[wide,.13,.52],{r:.05,bolster,inner:.62},0,0,0,.09)
  pad(o,face,[wide*.63,.05,.44],{r:.02,channels,cross,crown:.012},0,.052,.0,.09)
  const b=group(o,0,.045,.235,lean)
  // Drawn lying down, then stood up: its top faces the dash.
  const upright=group(b,0,back/2,0,-Math.PI/2)
  pad(upright,side,[wide*.98,.115,back],{r:.045,bolster:bolster*1.25,inner:.6},0,0,0)
  pad(upright,face,[wide*.6,.04,back*.84],{r:.018,channels,cross,crown:.012},0,.047,.01)
  if(rest){
    pad(b,side,[.25,.15,.085],{r:.035,crown:.004},0,back+.095,.005)
    for(const s of [-1,1])tube(b,m.metal,.005,[[s*.055,back-.02,0],[s*.055,back+.05,.003]],1,8)
  }
  // Rails and the tilt lever.
  for(const s of [-1,1])block(o,m.black,.03,.05,.42,s*wide*.36,-.085,0,.004)
  block(o,m.black,.014,.03,.09,(x<0?-1:1)*(wide/2+.004),.04,.2,.005,.5)
  return o
}

export function pedals(parent,m,x,y,z){
  for(const [dx,w,h] of [[-.115,.052,.05],[-.005,.052,.05],[.1,.042,.115]]){
    const o=group(parent,x+dx,y,z,-.5)
    block(o,m.rubber,w,h,.012,0,0,0,.004)
    for(let i=0;i<Math.round(h/.011);i++)block(o,m.black,w*.86,.0032,.004,0,-h/2+.007+i*.011,.0065)
    tube(parent,m.black,.006,[[x+dx,y+.02,z-.012],[x+dx,y+.12,z-.07],[x+dx,y+.27,z-.06]],8,8)
  }
}

/** Card for one side: rolled top, arm rest, handle, winder and pocket. */
export function doorCard(parent,m,{s,x,top,low,from,to,lean=.05,strip=true,insert=m.cloth,speaker=true,winder=true}){
  const o=group(parent,s*x,0,0),tall=top-low
  const wall=(y,out=0)=>-s*(out+lean*Math.max(0,y-low)/tall+.012*Math.sin(Math.PI*(y-low)/tall))
  const sheet=(mat,y0,y1,z0,z1,out)=>{
    const uv=surface(o,mat,12,8,(u,v)=>{
      const y=y0+(y1-y0)*v
      return [wall(y,out),y,z0+(z1-z0)*u]
    }).geometry.attributes.uv
    // The weave keeps its size on every card.
    for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*(z1-z0)*5,uv.getY(i)*(y1-y0)*5)
  }
  sheet(m.vinyl,low,top,from,to,0)
  sheet(insert,low+tall*.42,low+tall*.86,from+.06,to-.06,.006)
  tube(o,m.vinyl,.017,[[wall(top,.004),top,from],[wall(top,.004),top+.002,(from+to)/2],[wall(top,.004),top,to]],12,10)
  if(strip)for(const f of [.42,.86]){
    const y=low+tall*f
    tube(o,m.metal,.0028,[[wall(y,.008),y,from+.05],[wall(y,.008),y,to-.05]],1,6)
  }
  const mid=(from+to)/2,arm=low+tall*.6
  pad(o,m.vinyl,[.062,.05,.40],{r:.02},wall(arm,.036),arm,mid+.08)
  block(o,m.black,.012,.03,.10,wall(arm+.09,.008),arm+.095,mid-.18,.004)
  block(o,m.metal,.009,.013,.075,wall(arm+.09,.016),arm+.095,mid-.18,.003)
  if(winder){
    const y=low+tall*.5,z=mid-.24
    mesh(o,new T.CylinderGeometry(.017,.019,.018,20),m.metal,wall(y,.014),y,z,0,0,Math.PI/2)
    tube(o,m.metal,.0055,[[wall(y,.024),y,z],[wall(y,.03),y+.04,z+.045],[wall(y,.032),y+.062,z+.07]],8,8)
    mesh(o,new T.SphereGeometry(.0125,14,10),m.black,wall(y,.042),y+.062,z+.07)
  }
  // Map pocket and speaker below.
  pad(o,m.vinyl,[.034,.13,.46],{r:.014},wall(low+.1,.014),low+.105,mid+.12)
  if(speaker){
    const y=low+tall*.24,z=from+.13
    mesh(o,new T.CylinderGeometry(.062,.066,.01,28),m.black,wall(y,.006),y,z,0,0,Math.PI/2)
    for(let i=1;i<5;i++)mesh(o,new T.TorusGeometry(.012*i,.0016,5,28),m.rubber,wall(y,.0125),y,z,0,Math.PI/2)
  }
}

export function belt(parent,m,s,x,y0,y1,z){
  // Webbing down the pillar, with its slide and buckle.
  const o=group(parent)
  const strap=surface(o,m.strap,1,10,(u,v)=>[s*(x[0]+(x[1]-x[0])*v),y0+(y1-y0)*v,z-.023+.046*u])
  strap.name='belt'
  block(o,m.black,.02,.06,.062,s*x[1],y1,z,.006)
  block(o,m.metal,.006,.014,.05,s*(x[1]-.011),y1,z,.002)
}

/** Under the dash: walls beside the feet and the bulkhead, so no paint shows. */
export function footwell(parent,m,{half,top,low,front,back}){
  for(const s of [-1,1])surface(parent,m.carpet,8,6,(u,v)=>[s*half,low+(top-low)*v,front+(back-front)*u])
  surface(parent,m.carpet,8,8,(u,v)=>[-half+2*half*u,low+(top-low)*v,front+.10*(1-v)**2])
}
export function visors(parent,m,{x,y,z,wide=.36,tilt=.25}){
  for(const s of [-1,1]){
    pad(parent,m.roof,[wide,.016,.135],{r:.0075,crown:0},s*x,y,z,tilt)
    tube(parent,m.metal,.004,[[s*(x+wide/2),y+.004,z-.06],[s*(x+wide/2+.02),y+.018,z-.062]],1,6)
  }
}
export function handbrake(parent,m,x,y,z){
  tube(parent,m.metal,.008,[[x,y,z],[x,y+.055,z-.17]],1,10)
  tube(parent,m.black,.0125,[[x,y+.04,z-.125],[x,y+.078,z-.24]],1,12)
  mesh(parent,new T.SphereGeometry(.006,10,8),m.metal,x,y+.080,z-.247)
  block(parent,m.black,.05,.02,.13,x,y+.004,z-.03,.008)
}
export function gaiter(parent,m,x,y,z,w=.075,h=.07){
  // Pleated boot of the gear lever.
  const g=new T.LatheGeometry(Array.from({length:12},(_,i)=>{
    const t=i/11
    return new T.Vector2(w*(1-t)**.8+.013+(i%2)*.0035,h*t)
  }),24)
  mesh(parent,g,m.rubber,x,y,z)
  mesh(parent,new T.TorusGeometry(w+.012,.004,8,28),m.black,x,y+.002,z,Math.PI/2)
}
export {surface}
