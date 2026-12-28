import * as T from 'three'
import {point,random,geometry,canvas} from './core.js'
import {atGate} from './marisel.js'
import {receiveLamps} from './lamps.js'

const wood=[0x65452e,0x816046,0x5e4433,0x644231]
const old=[0x5b3e2d,0x63513d,0x513425,0x644231]
const slate=0x5f5a53,dark=0x35271c,iron=0x27251e
const lift=(p,h)=>new T.Vector3(p.x,p.y+h,p.z)
const pair=[-1,1]

// Each rail meets its post at the height of the actual verge. Leave a
// little daylight between boards and follow the uneven line of the ditch.
function panel(w,a,b,r,type,colors){
  const m=w.details,length=a.distanceTo(b)
  if(length<.35)return
  const forward=Math.atan2(b.z-a.z,b.x-a.x)
  const lean=(r()-.47)*.081
  const pick=()=>colors[Math.floor(r()*4)]
  const h=type===1?1.26:type===2?1.02:1.04
  m.active=w.course?.panel(a,b,h,type===1?52:32,type===1?1380:784)
  const post=lift(b,h+.16*r())
  post.x+=lean
  m.beam(lift(b,-.29),post,.148,.157,pick())
  const levels=type===2?[.29,.62,.97]:[.34,h-.144]
  for(const height of levels){
    m.beam(lift(a,height+.07*r()),lift(b,height+.07*r()),.082+.034*r(),.116+.025*r(),pick())
  }
  if(type!==1){m.active=null;return}
  const n=Math.max(2,Math.round(length/.208))
  const width=length/n-.043
  for(let i=0;i<n;i++){
    const u=(i+.5)/n
    const base=a.clone().lerp(b,u)
    const y=.5*base.y+.5*w.ground(base.x,base.z)
    const top=h+.063*r()+.071*Math.sin(u*3.14)
    base.x+=Math.sin(forward)*.074
    base.z-=Math.cos(forward)*.074
    base.y=y+top*.5-.041
    const c=pick()
    m.box(base,width,top,.061,forward,c)
    const side=new T.Vector3(Math.cos(forward)*width*.5,0,Math.sin(forward)*width*.5)
    const high=lift(base,top*.5)
    m.face(high.clone().sub(side),high.clone().add(side),lift(high,.078),null,c)
  }
  m.active=null
}

function plaques(w,rows){
  if(!globalThis.document?.createElement)return
  const map=canvas(1024,512,(c,width,height)=>{
    c.fillStyle='#153352'
    c.fillRect(0,0,width,height)
    c.lineWidth=2
    c.strokeStyle=c.fillStyle='#dee5db'
    c.textAlign='center'
    c.font='bold 44px Georgia'
    for(let i=0;i<rows.length;i++){
      const u=(i%8)*128,v=(i>>3)*64
      c.strokeRect(u+6,v+5,116,54)
      c.fillText(String(12+i*3+(i%5)),u+64,v+46)
    }
  },false)
  const pos=[],idx=[],uv=[]
  for(let i=0;i<rows.length;i++){
    const base=pos.length/3
    for(const [x,y,j] of [[0,0,0],[1,0,1],[1,1,2],[0,1,3]]){
      const p=rows[i][j]
      pos.push(p.x,p.y,p.z)
      uv.push(((i%8)+.016+x*.968)/8,1-((i>>3)+.97-y*.94)/8)
    }
    idx.push(base,base+1,base+2,base,base+2,base+3)
  }
  const m=new T.MeshLambertMaterial({map,side:T.DoubleSide})
  m.onBeforeCompile=shader=>receiveLamps(shader,w,1.3)
  const mesh=new T.Mesh(geometry(pos,idx,null,uv),m)
  mesh.receiveShadow=true
  w.put(mesh,125)
}

// Double farm gate and a pedestrian leaf. More elaborate portals carry a
// separate roof over the wicket, pegged braces, finials and a small mailbox.
function portal(w,p,plates){
  const r=random(3662+p.s),m=w.details
  const {gs,side,kind}=p
  const fancy=kind==='church'||kind==='gallery'||kind==='lime'
  const covered=fancy||p.seed>.33&&!p.barn
  const wicket=p.barn?0:p.seed<.49?-1:1
  const frame=atGate(w.track,p)
  const center=frame.point,theta=frame.heading
  const c=Math.cos(theta),s=Math.sin(theta)
  const level=w.ground(center.x,center.z)
  const at=(x,y,z=0)=>new T.Vector3(center.x+c*x-s*z,level+y,center.z+s*x+c*z)
  const block=(x,y,z,width,height,depth,col)=>m.box(at(x,y,z),width,height,depth,theta,col)
  const face=(a,b,c,d,col)=>m.face(at(...a),at(...b),at(...c),at(...d),col)
  const palette=p.seed<.42?old:wood
  const pick=()=>palette[Math.floor(r()*4)]
  const trim=palette[1],walnut=palette[0],primary=p.barn?1.91:1.73
  const walk=1.36
  const high=kind==='church'?3.76:fancy?3.11:covered?2.54:1.64
  const top=fancy?1.77:p.barn?1.14:1.41
  function upright(x,y){
    w.course?.post(at(x,0),.143,y,'timber')
    block(x,y*.5-.16,0,.24,y+.32,.246,walnut)
    block(x,.18,0,.268,.494,.268,dark)
    block(x,y-.107,0,.318,.132,.308,trim)
    block(x,y+.01,0,.369,.084,.368,walnut)
    if(!covered)return
    for(const h of [.57,1.93])block(x,h,0,.264,.098,.264,trim)
    for(let i=0;i<4;i++){
      const y=.77+i*.253
      const a=at(x,y-.117,.124),b=at(x+.077,y,.124)
      const q=at(x,y+.117,.124),d=at(x-.077,y,.124),o=at(x,y,.147)
      m.face(a,b,o,null,trim);m.face(b,q,o,null,walnut)
      m.face(q,d,o,null,trim);m.face(d,a,o,null,dark)
    }
  }
  function cap(x,y,span){
    const l=x-span*.5,r=x+span*.5
    block(x,y,.003,span-.34,.163,.264,trim)
    block(x,y+.166,.003,span+.11,.124,.297,walnut)
    for(const k of pair){
      face([l,y+.064,k*.476],[r,y+.064,k*.476],[r,y+.483,0],[l,y+.483,0],slate)
      block(x,y+.038,k*.47,span+.026,.079,.084,dark)
    }
    block(x,y+.492,0,span+.187,.083,.086,trim)
    for(const k of pair){
      const u=x+k*(span*.5-.31)
      m.beam(at(u,y-.644),at(u-k*.555,y),.109,.112,walnut)
      block(u,y+.445,0,.105,.501,.116,trim)
    }
  }
  function leaf(x,sign,angle,width,height){
    const ca=Math.cos(angle),sn=Math.sin(angle)
    const here=(u,v,z)=>at(x+sign*(u*ca+z*sn),v,z*ca-u*sn)
    const h=theta-sign*angle
    m.active=w.course?.panel(here(0,0,0),here(width,0,0),height,51,1270)
    for(const y of [.35,height-.132]){
      m.box(here(width*.5,y,0),width,.124,.114,h,walnut)
      m.box(here(.22,y,.086),.48,.06,.062,h,iron)
    }
    const n=Math.floor(width/(p.barn?.284:.148))
    for(let i=0;i<n;i++){
      const f=(i+.5)/n
      const top=height+.12*Math.sin(f*3.14)+.04*r()
      m.box(here(width*f,(top+.112)/2,-.048),width/n-.036,top-.112,.093,h,pick())
    }
    m.beam(here(.04,.31,.06),here(width-.06,height-.14,.06),.068,.108,trim)
    m.box(here(width-.14,.996,.092),.222,.063,.071,h,iron)
    m.active=null
  }
  for(const k of pair)upright(k*primary,fancy||k===wicket?high:1.67)
  const open=p.seed<.26||p.barn&&p.seed>.67
  for(const k of pair){
    const angle=open?.87+r()*.65:r()*.024
    leaf(k*(primary-.134),-k,angle,primary-.158,top)
  }
  if(fancy)cap(0,high,primary*2+.76)
  if(wicket){
    const h=Math.min(high,2.38)
    upright(wicket*(primary+walk),h)
    if(covered)cap(wicket*(primary+walk/2),h,walk+.59)
    leaf(wicket*(primary+walk-.152),-wicket,p.seed>.83?.49:0,walk-.31,top-.09)
    const pole=wicket*(primary+walk)
    block(pole,.98,.18,.375,.272,.211,p.seed<.36?0x4b6458:0x813a29)
    block(pole,1.13,.185,.411,.042,.239,0x363735)
    block(pole,1.047,.29,.269,.032,.019,iron)
    plates.push([at(pole-.169,1.29,.14),at(pole+.169,1.29,.14),at(pole+.169,1.46,.14),at(pole-.169,1.46,.14)])
  }
  // The fences connect directly to the outer posts even where the road
  // is curving. Keep each run on its own side of the nearest gate.
  for(const k of pair){
    const along=-k*side
    const offset=primary+(k===wicket?walk:0)
    const start=at(k*offset,0)
    const radius=11.4+5.73*r()+(fancy?2:0)
    let reach=radius
    for(const q of w.hamlet.sites){
      if(!q.present||q.side!==side)continue
      const gap=(q.gs-gs)*along
      if(gap>0)reach=Math.min(reach,gap*.493)
    }
    const n=Math.max(1,Math.round((reach-offset)/2.58))
    let prev=start
    const type=p.barn?2:p.kind==='glazed'||fancy?1:0
    for(let i=1;i<=n;i++){
      const station=gs+along*(offset+(reach-offset)*i/n)
      const base=point(w.track.sample(station),side*(w.track.width*.5+p.setback+.09*(r()-.5)))
      base.y=w.ground(base.x,base.z)
      panel(w,prev,base,r,type,palette)
      prev=base
    }
    const step=2.53+.22*r()
    const road=w.track.sample(gs+reach*along)
    const setback=w.track.width*.5+p.setback
    for(let i=1;i<=2+Math.floor(p.seed*5.7);i++){
      const end=point(road,side*(setback+i*step),0,-along*i*.18)
      if(w.hamlet.clear(end.x,end.z,.6)||w.nearest(end.x,end.z).d<6.2)break
      end.y=w.ground(end.x,end.z)
      panel(w,prev,end,r,2,old)
      prev=end
    }
  }
}

export function gates(w){
  const plates=[]
  for(const p of w.hamlet.sites)if(p.present)portal(w,p,plates)
  if(plates.length)plaques(w,plates)
}
