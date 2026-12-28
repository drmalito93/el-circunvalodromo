import * as T from 'three'
import {random} from '../../noise.js'
import {onScreen} from './linkage.js'

// Laminated glass remains in the frame. Construct the crack as two narrow
// faces, one catching sky light, the other in shadow, on the bent screen.
// The cabin and coachwork use the same cuts in developed coordinates.
function chip(strength,side,sample){
  const rand=random(8170+(side<0?17:0))
  const pos=[],colour=[]
  const point=(x,y)=>sample((x-.5)*1.84,.069+.856*y)
  const inside=(x,y)=>Math.abs(x-.5)<.493&&Math.abs(y-.5)<.494
  function line(a,b,width){
    const [x,y]=a,[u,v]=b
    if(!inside(x,y)||!inside(u,v))return
    const length=Math.hypot(u-x,v-y)||1
    const dx=(y-v)/length*width,dy=(u-x)/length*width*1.72
    const start=point(x,y),end=point(u,v)
    for(const s of [-1,1]){
      const p=point(x+dx*s,y+dy*s),q=point(u+dx*s,v+dy*s)
      pos.push(...start,...end,...q,...start,...q,...p)
      const l=s>0?.56+rand()*.65:.008
      for(let j=0;j<6;j++)colour.push(.9*l,.98*l,l)
    }
  }
  function split(root,heading,reach,level=0){
    let a=root,theta=heading
    let along=0
    while(along<reach){
      const size=.0045+rand()*.012
      theta=theta*.83+heading*.17+(rand()-.5)*.49
      const b=[a[0]+Math.cos(theta)*size,a[1]+Math.sin(theta)*size*1.74]
      if(!inside(...b))return
      line(a,b,(.00073+.00048*rand())*(1-.26*level)*(1-.55*along/reach))
      along+=size
      if(level<2&&rand()<.11)split(b,theta+(.36+rand()*.67)*(rand()<.5?-1:1),reach*.32,level+1)
      a=b
    }
  }
  function star(x,y,energy){
    const count=Math.floor(11+14*energy)
    const hub=[x,y],bearings=[]
    for(let i=0;i<count;i++){
      const angle=Math.PI*2*(i+.73*rand())/count
      const length=(.035+energy*.14)*(.4+rand()**3*3.1)
      bearings.push(angle)
      split(hub,angle,length)
    }
    for(let r=1;r<11;r++){
      let previous
      for(let j=0;j<=count;j++){
        const angle=bearings[j%count]
        const radius=(.0017+.00066*rand())*r**1.25
        const tip=[x+Math.cos(angle)*radius,y+Math.sin(angle)*radius*1.74]
        if(previous&&rand()>.054*r)line(previous,tip,.00081)
        previous=tip
      }
    }
  }
  star(side<0?.125:.86,.177,strength)
  if(strength>.54)star(side<0?.812:.228,.827,strength*.57)
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colour,3))
  return g
}
export function fracturedPane(parent,sample=(u,t)=>onScreen(u,t,-.002)){
  let mesh,side,stress
  return c=>{
    const amount=c?.screen||0
    if(amount<.04){
      if(mesh)mesh.visible=false
      return
    }
    if(!mesh){
      const mat=new T.MeshBasicMaterial({transparent:true,side:T.DoubleSide,vertexColors:true,
        depthWrite:false,toneMapped:false,opacity:.55,forceSinglePass:true})
      mesh=new T.Mesh(new T.BufferGeometry(),mat)
      mesh.name='Laminated screen fractures'
      mesh.renderOrder=4
      parent.add(mesh)
    }
    mesh.visible=true
    if(stress===amount&&side===c.crackSide)return
    stress=amount;side=c.crackSide
    mesh.geometry.dispose()
    mesh.geometry=chip(stress,side,sample)
  }
}
