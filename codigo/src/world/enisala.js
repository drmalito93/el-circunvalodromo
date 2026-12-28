import {axes,panes,thatch,weatheredTile,terracotta} from './farmhouse.js'
import {point,random,color} from './core.js'

// Low houses with a central passage, deep eaves and a long painted porch.
// Local +Z points into the front yard. Foundations reach below the grade.
function cottage(w,m,p,r,paint,roof){
  const {a,b,y,heading}=p
  const g=axes(m,p),{box,face,beam}=g
  const stone=0x777362,trim=0xe6e1ca,plaster=0xe8dfce,shadow=0x473b2b
  const straw=roof===thatch,lip=straw?.27:.14
  const e=3.08,top=e+(straw?2.16:1.75),front=b+1.72,back=-b-.58
  const mid=.47,over=a+.57
  w.buildings.push({x:p.x,z:p.z,r:Math.hypot(a,b)+1.2})
  w.course.box({...p,y:y-1.6},2*a,2*b,4.78,heading,'concrete')
  w.course.box({...g.at(0,0,b+.73),y:y-1.41},a*2+.18,1.53,1.91,heading,'stone')
  box(0,-.55,0,2*a+.13,1.96,2*b+.163,stone)
  box(0,1.735,0,2*a,2.67,2*b,plaster)
  box(0,.52,0,2*a+.031,.203,2*b+.036,paint)
  box(0,-.28,b+.7,2*a+.02,1.32,1.5,0xa9a48d)
  box(0,.39,b+.73,2*a+.23,.113,1.58,trim)
  for(const z of [back,front]){
    face([-over,e,z],[over,e,z],[over,top,mid],[-over,top,mid],roof)
    box(0,e-.048,z,2*over,lip,.178,roof)
    box(0,e-.158,z+.011,2*over+.06,.117,.136,paint)
    if(straw){
      for(let x=-over+.036;x<over;x+=.089){
        const h=.16+.096*r()
        box(x,e-.017,z+.088*Math.sign(z),.076,h,.031,color(0xc0a67e,.33+.5*r()))
      }
    }
  }
  box(0,top,mid,2*over+.13,.158,.246,roof)
  box(a*.46,top-.17,-.37,.54,1.84,.46,plaster)
  box(a*.46,top+.72,-.37,.68,.138,.59,0x793f2c)
  box(a*.46,top+.79,-.37,.46,.057,.36,shadow)
  for(const sign of [-1,1]){
    const x=sign*a
    face([x,e-.07,back+.4],[x,top,mid],[x,e-.07,front-.32],null,plaster)
    box(x,e-.079,mid,.13,.135,front-back-.65,paint)
    for(const z of [back,front]){
      beam([sign*over,e-.071,z],[sign*over,top+.11,mid],.15,.22,paint)
      beam([sign*(over+.074),e-.094,z],[sign*(over+.074),top+.084,mid],.046,.043,trim)
    }
    for(let i=-1;i<=1;i++)box(x+sign*.027,3.83,mid+i*.21,.086,.36-Math.abs(i)*.08,.12,0x34362f)
    box(x+sign*.042,1.71,0,.104,1.32,.97,paint)
    box(x+sign*.109,1.73,0,.062,1.13,.816,panes)
    box(x+sign*.154,1.73,0,.027,1.17,.054,trim)
    box(x+sign*.154,1.952,0,.028,.052,.84,trim)
    box(x+sign*.143,1.041,0,.217,.078,1.13,trim)
  }
  const sill=b+1.315
  for(let i=-3;i<=3;i++){
    const x=i*(a-.13)/3
    box(x,1.69,sill,.117,2.6,.137,paint)
    box(x,.619,sill,.175,.42,.189,trim)
    box(x,2.665,sill,.169,.38,.172,paint)
    for(const k of [-1,1])if(Math.abs(i+k)<=3)
      beam([x,2.424,sill],[x+k*.377,2.85,sill],.09,.076,paint)
    if(i===-1||i===0||i===3)continue
    for(let j=1;j<=7;j++){
      const u=x+j/8*(a-.13)/3
      box(u,.797,sill,.084,.631,.047,j%2?paint:trim)
      box(u,.856,sill,.146,.114,.064,paint)
    }
  }
  box(0,2.899,sill,2*a+.11,.168,.143,paint)
  box(0,2.921,sill+.08,2*a+.09,.045,.044,trim)
  for(const k of [-1,1])box(k*(a-.13)*2/3,1.125,sill,.6667*(a-.13),.082,.141,paint)
  box(0,1.457,b+.043,1.152,2.07,.103,paint)
  box(0,1.39,b+.109,.906,1.85,.074,0x405452)
  box(0,1.875,b+.152,.718,.66,.042,panes)
  for(const k of [-1,1]){
    for(const f of [.41,.773]){
      const x=a*k*f,z=b+.068
      box(x,1.698,z,1.171,1.397,.107,paint)
      box(x,1.713,z+.069,1.,1.211,.069,panes)
      box(x,1.713,z+.115,.062,1.27,.048,trim)
      box(x,1.949,z+.109,1.08,.061,.049,trim)
      box(x,1.,z+.013,1.33,.092,.271,trim)
    }
  }
  for(let i=0;i<3;i++)box(0,.336-.14*i,sill+.265+i*.274,1.72+.16*i,.2,.39,stone)
}

function fence(w,s,side,length,paint,r){
  const m=w.details
  let prev=null
  for(let k=-length;k<=length;k++){
    const road=w.track.sample(s+2.18*k)
    const q=point(road,6.27*side)
    q.y=w.ground(q.x,q.z)
    if(prev&&k!==0&&k!==1){
      m.active=w.course.panel(prev,q,1.04,52,1240,'wood')
      m.box(prev.clone().setY(prev.y+.446),.125,1.37,.126,road.heading,0x645039)
      for(const h of [.265,.758])m.beam(prev.clone().setY(prev.y+h),q.clone().setY(q.y+h),.073,.081,0x604a31)
      for(let j=0;j<13;j++){
        const a=prev.clone().lerp(q,(j+.51)/13),h=.85+r()*.086
        a.y+=h*.5+.055
        m.box(a,.051,h,.128,road.heading,color(paint,.62+.49*r()))
      }
      m.active=null
    }
    prev=q
  }
}

export function homesteadsByLake(w,m){
  const r=random(2918)
  const sites=[
    [74,1,16,5.25,2.58,0x397595,thatch,6],
    [1742,-1,18,5.96,2.97,0x477481,weatheredTile,8],
    [2698,1,20,5.62,2.74,0x477972,terracotta,6],
    [2776,-1,14,5.49,2.47,0x2d76a0,thatch,8],
    [2814,-1,18,5.88,2.77,0x487270,weatheredTile,7],
    [2853,1,14,5.45,2.53,0x286796,thatch,6],
    [2904,-1,16,5.74,2.71,0x607a67,terracotta,7],
    [2955,1,17,5.21,2.49,0x346d92,thatch,7],
    [2998,1,14,5.65,2.76,0x4c7981,weatheredTile,6],
    [3065,-1,18,5.9,2.69,0x38619a,thatch,9],
    [3155,1,16,6.17,2.94,0x6a7260,terracotta,6]
  ]
  for(const [s,side,d,a,b,paint,roof,fences] of sites){
    const road=w.track.sample(s),centre=point(road,d*side)
    const heading=road.heading+side*Math.PI/2+.24*(r()-.5)
    const {x,z}=centre
    const site={x,z,a,b,heading,cos:Math.cos(heading),sin:Math.sin(heading)}
    const {at}=axes(m,{...site,y:0})
    let y=-Infinity
    for(const i of [-1,0,1])for(const j of [-1,0,1]){
      const q=at(i*a,0,j*b)
      y=Math.max(y,w.ground(q.x,q.z))
    }
    site.y=y-.147
    cottage(w,m,site,r,paint,roof)
    fence(w,s,side,fences,r()<.54?paint:0x9a8454,r)
  }
}
