import * as T from 'three'
import {Details,canvas,mix} from './core.js'
import {reflectionLayer} from './probe.js'

// A reversible aerial tramway above the Bâlea valley. The inspector and
// the moving cars both use the same suspended path as the visible cables.
export function tramway(ground){
  const at=(d,h,u=0)=>new T.Vector3((d-125)*.75-16+.8*u,h,-d+.6*u)
  const nodes=[-295,-130,-48,92,171,291,394,489,575].map((d,i)=>{
    const p=at(d,0)
    return [d,ground(p.x,p.z)+[19,31,42,37,29,33,45,36,19][i]]
  })
  function height(d){
    let i=1
    while(i<nodes.length-1&&nodes[i][0]<d)i++
    const [a,y]=nodes[i-1],[b,z]=nodes[i]
    const t=(d-a)/(b-a)
    return mix(y,z,t)-(b-a)*t*(1-t)*.098
  }
  // Survey the hillside beneath both cars, including the outer corners
  // of the cars. Lift the adjacent supports if any crest is too close.
  for(let n=1;n<nodes.length;n++){
    const a=nodes[n-1][0],b=nodes[n][0]
    let rise=0
    for(let d=a;d<=b;d+=2){
      const h=height(d)
      for(const side of [-1,1])for(const offset of [-1.6,1.6]){
        const p=at(d+offset,h,side*4.9)
        rise=Math.max(rise,ground(p.x,p.z)+16-h)
      }
    }
    nodes[n-1][1]+=rise
    nodes[n][1]+=rise
  }
  return {at,height,nodes}
}

export function makeCableway(w){
  const {at,height,nodes}=tramway(w.ground)
  const m=w.details,steel=0x575e5c,rust=0x463c32,dark=0x313530
  const heading=-Math.atan(.75)
  const wire=(points,gauge)=>w.cables.run(points,gauge)
  for(const [d,top] of nodes){
    const q=at(d,0)
    const floor=w.ground(q.x,q.z)-5.8
    const steps=Math.ceil((top-floor)/4.3)
    const layer=i=>{
      const t=i/steps,r=mix(2.42,.84,t)
      return [[-1,-1],[-1,1],[1,1],[1,-1]].map(([x,y])=>at(d+x*r*.8,mix(floor,top-.8,t),y*r))
    }
    for(let i=0;i<steps;i++){
      const lo=layer(i),hi=layer(i+1)
      for(let j=0;j<4;j++){
        const k=(j+1)%4
        m.beam(lo[j],hi[j],.166,.166,steel)
        m.beam(hi[j],hi[k],.088,.088,steel)
        m.beam(lo[i%2?j:k],hi[i%2?k:j],.092,.092,steel)
        m.beam(lo[i%2?k:j],hi[i%2?j:k],.062,.062,steel)
        if(i%3===0)m.box(hi[j],.26,.33,.23,heading,rust)
        if(!i){
          const p=lo[j].clone()
          p.y=w.ground(p.x,p.z)-.61
          m.box(p,.92,2.4,.91,heading,0x848078)
        }
      }
    }
    // A vertical inspection ladder, a grated walkway and two guards
    // above the guide wheels on the crosshead.
    for(const side of [-1,1]){
      const bottom=at(d+.77,floor,side*.245),end=at(d+.77,top+.42,side*.245)
      m.beam(bottom,end,.061,.061,dark)
      for(const i of [-1,1]){
        const outer=at(d+.54*i,top-.29,4.52*side)
        const inner=at(d+.54*i,top-.29,-4.52*side)
        m.beam(outer,inner,.156,.23,steel)
        m.beam(at(d+.58*i,top-3.57,.77*side),at(d+.58*i,top-.29,4.07*side),.178,.18,steel)
        for(let j=0;j<4;j++){
          const a=at(d+.62*i,top-.31,side*(.66+j*1.17))
          m.beam(a,a.clone().add(new T.Vector3(0,1.06,0)),.047,.048,rust)
        }
        wire([at(d+.62*i,top+.72,side*.65),at(d+.62*i,top+.72,side*4.15)],.057)
      }
      m.beam(at(d-1.6,top-.135,side*3.5),at(d+1.6,top-.135,side*3.5),.44,.244,dark)
      for(const k of [-1,1]){
        m.box(at(d+k,top-.12,3.5*side),.53,.39,.39,heading,0x736d5b)
      }
    }
    for(let h=floor;h<top+.46;h+=.46)m.beam(at(d+.77,h,-.248),at(d+.77,h,.248),.029,.035,rust)
    m.box(at(d,top-.45),1.69,.122,8.56,heading+Math.PI*.5,steel)
  }
  for(const k of [-1,1])for(let n=1;n<nodes.length;n++){
    const a=nodes[n-1][0],b=nodes[n][0]
    for(const [offset,width] of [[0,.057],[.216,.024]]){
      const span=[]
      for(let i=0;i<=24;i++){
        const d=mix(a,b,i/24)
        span.push(at(d,height(d)-offset,k*3.5))
      }
      wire(span,width)
    }
  }

  const cabin=(id,sign)=>{
    const root=new T.Group(),bogie=new T.Group(),body=new T.Group()
    root.add(bogie,body)
    root.rotation.y=heading
    const make=group=>new Details({lampUniforms:w.lampUniforms,put(o){
      o.layers.enable(reflectionLayer)
      group.add(o)
    }})
    const t=make(bogie),b=make(body)
    t.box([0,.146,0],.28,.19,2.87,0,dark)
    for(const z of [-1.24,-.93,-.62,.62,.93,1.24]){
      t.box([0,.071,z],.325,.18,.22,0,steel)
      for(const k of [-1,1])t.box([k*.17,.083,z],.046,.102,.107,0,rust)
    }
    t.box([-.16*sign,-.032,0],.22,.58,.67,0,dark)
    t.finish()
    // Suspended red enamel coach, with wraparound glazing, doors,
    // rounded lower skirts, under-frame and roof escape hatch.
    const red=0xd42917,bright=0xf23621,rubber=0x202221,cream=0xe6dcbf
    const part=(x,y,z,sx,sy,sz,col)=>b.box([x,y,z],sx,sy,sz,0,col)
    const strut=(a,c,r,tint=dark)=>b.beam(a,c,r,r,tint)
    for(const s of [-1,1]){
      strut([-.27*sign,-.12,s*.21],[0,-2.98,s*.74],.119)
      strut([0,-1.69,s*.47],[.83*s,-3.02,s*1.17],.068)
    }
    strut([-.27*sign,-.15,.22],[-.27*sign,-.15,-.22],.149)
    strut([-.17*sign,-1.11,.41],[-.17*sign,-1.11,-.41],.095)
    part(.03,-2.98,0,1.26,.194,1.91,steel)
    const ring=(y,rx,rz,r)=>[
      [rx-r,y,rz],[-rx+r,y,rz],[-rx,y,rz-r],[-rx,y,-rz+r],
      [-rx+r,y,-rz],[rx-r,y,-rz],[rx,y,-rz+r],[rx,y,rz-r]
    ]
    const bands=[
      [-3.02,1.06,1.47,.24,cream],[-3.14,1.29,1.71,.32,red],
      [-3.33,1.28,1.71,.31,rubber],[-3.38,1.279,1.72,.31,0x233538],
      [-4.47,1.334,1.789,.328,bright],[-4.59,1.335,1.789,.328,cream],
      [-4.69,1.337,1.786,.329,red],[-5.34,1.275,1.722,.312,0x8e190e],
      [-5.54,1.015,1.51,.27,steel],[-5.61,1.0,1.49,.27,dark]
    ]
    const rings=bands.map(a=>ring(...a))
    for(let i=0;i<bands.length-1;i++){
      const row=rings[i],next=rings[i+1],glass=i===3
      for(let j=0;j<8;j++){
        const n=(j+1)%8
        b.face(row[j],row[n],next[n],next[j],glass?(j%2?0x3c5355:0x1b2b34):bands[i][4])
        if(glass){
          strut(row[j],next[j],.067,red)
          if(!(j%2)){
            const at=(line,f)=>line[j].map((v,k)=>mix(v,line[n][k],f))
            for(const f of [.33,.67])strut(at(row,f),at(next,f),.036,steel)
          }
        }
      }
    }
    part(0,-5.585,0,1.95,.069,2.98,rubber)
    for(const x of [-.77,0,.77])part(x,-5.64,0,.105,.093,2.83,dark)
    for(const z of [-1.09,-.25,.25,1.09])part(0,-5.65,z,2.03,.12,.103,rubber)
    for(const k of [-1,1]){
      part(1.33*k,-4.67,0,.043,.039,2.774,steel)
      part(0,-4.66,1.78*k,1.97,.048,.045,steel)
      for(const z of [-.51,0,.51])strut([1.278*k,-3.26,z],[1.317*k,-5.33,z],.044,rubber)
      strut([1.339*k,-4.64,.108],[1.317*k,-4.99,.108],.046,cream)
    }
    b.finish()
    const plate=canvas(128,128,c=>{
      c.fillStyle='#cc271f';c.fillRect(0,0,128,128)
      c.fillStyle='#fff4d7';c.font='bold 112px sans-serif';c.textAlign='center'
      c.fillText(id,64,106)
    },false)
    const number=new T.Mesh(new T.PlaneGeometry(.53,.53),new T.MeshLambertMaterial({map:plate}))
    number.position.set(0,-5,1.764)
    number.rotation.x=-.096
    number.layers.enable(reflectionLayer)
    body.add(number)
    const reverse=number.clone()
    reverse.position.z*=-1
    reverse.rotation.set(-.096,Math.PI,0,'YXZ')
    body.add(reverse)
    root.name='Bâlea • '+id
    w.group.add(root)
    return (d,clock)=>{
      root.position.copy(at(d,height(d),sign*3.5))
      bogie.rotation.x=Math.atan2(height(d+1.3)-height(d-1.3),3.25)
      body.rotation.z=.017*Math.sin(clock*1.16+id)+.007*Math.sin(d*.26)
      body.rotation.x=.01*Math.cos(clock*.88+d*.14)
    }
  }
  const carA=cabin(1,1),carB=cabin(2,-1)
  let time=0
  w.move=(dt,clock)=>{
    time=clock??time+dt
    const travel=404*Math.sin(.0092*time-.066)
    carA(140+travel,time)
    carB(140-travel,time)
  }
  w.move(0)
}
