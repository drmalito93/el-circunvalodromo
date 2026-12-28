import * as T from 'three'

// Half span of the glass as a fraction of the full front aperture.
export const screenEdge=.94

// A developed coordinate system on the glass. The rain, cabin and exterior
// all use the same blade paths, in metres relative to the driver's eye.
export const pivots=[-.174,.439],pivotY=.074,bladeStart=.115,bladeEnd=.574,lead=.046
export const glassHeight=Math.hypot(.475,.667)
export const sweepAngle=turns=>.051+.859*(1-Math.cos(turns*2*Math.PI))
export const glassHalfSpan=.775,glassTaper=.042
export const screenWidthAt=t=>glassHalfSpan-glassTaper*t
export const onScreen=(u,t,d=0)=>pane(.34+u*screenWidthAt(t),t*glassHeight,d)
export function pane(x,y,d=0){
  const v=y/glassHeight
  const side=(x-.34)/screenWidthAt(v)
  return [x,-.217+.475*v+.8146*d,-1.018+.667*v+.048*side*side-.58*d]
}

// Invert the linkage at a point on the windscreen. The rubber strip is
// mounted slightly ahead of the arm, so this is not quite atan2(y,x).
export function bladeAngle(x,y,pivot){
  const dx=x-pivot,dy=y-pivotY
  const r2=dx*dx+dy*dy-lead*lead
  if(r2<bladeStart*bladeStart||r2>bladeEnd*bladeEnd)return -1
  return Math.atan2(dy,dx)-Math.atan2(lead,Math.sqrt(r2))
}
export function wipedInterval(a,b,out){
  out.low=Math.min(sweepAngle(a),sweepAngle(b))
  out.high=Math.max(sweepAngle(a),sweepAngle(b))
  if(Math.floor(b)>Math.floor(a))out.low=sweepAngle(0)
  if(Math.floor(b+.5)>Math.floor(a+.5))out.high=sweepAngle(.5)
  return out
}

export function wiperAssembly(parent,glass){
  const geometry=new T.BufferGeometry()
  const colors=[],index=[],section=[]
  const colour=new T.Color()
  // Construct a slim rectangular section with light-catching rounded edges.
  function beam(points,width,thickness,paint,highlight=paint){
    const base=section.length
    for(const [u,v,z] of points){
      for(const [w,h] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
        section.push([u,v+w*width*.5,z+h*thickness*.5])
        colour.set(w>0?highlight:paint)
        colors.push(colour.r,colour.g,colour.b)
      }
    }
    const quad=(a,b,c,d)=>index.push(base+a,base+b,base+c,base+c,base+d,base+a)
    const end=4*(points.length-1)
    for(let i=0;i<end;i+=4)for(let k=0;k<4;k++){
      const a=i+k,b=i+(k+1)%4
      quad(a,b,b+4,a+4)
    }
    quad(0,3,2,1);quad(end,end+1,end+2,end+3)
  }
  const steel=0x9b9f9e,chrome=0xeeeae0,black=0x11151a
  const axle=(bladeStart+bladeEnd)*.5
  beam([[-.011,0,.012],[.019,0,.012]],.025,.028,0x353639,steel)
  beam([[-.006,0,.027],[.007,0,.027]],.013,.007,steel,chrome)
  beam([[0,0,.021],[.079,.004,.026],[.126,.013,.024]],.016,.009,0x535655,steel)
  beam([[.084,.005,.028],[.17,.022,.026],[.252,.035,.025],[axle,lead,.026]],.008,.005,steel,chrome)
  const length=bladeEnd-bladeStart
  const samples=Array.from({length:11},(_,i)=>[bladeStart+length*i*.1,lead,.004])
  beam(samples,.0063,.008,black,black)
  beam(samples.map(([x,v])=>[x,v,.009]),.004,.0038,0x505054,steel)
  for(const sign of [-1,1]){
    const strut=(x,d)=>[axle+x*sign,lead,d]
    beam([strut(0,.026),strut(.055,.025),strut(.118,.017)],.0052,.004,0x6a6b69,chrome)
    beam([strut(.035,.01),strut(.114,.018),strut(.198,.01)],.0046,.003,0x323236,steel)
    for(const x of [.035,.116,.195]){
      beam([strut(x-.004,.013),strut(x+.004,.013)],.009,.008,black,steel)
    }
  }
  beam([[axle-.011,lead,.019],[axle+.011,lead,.019]],.014,.016,0x2d3034,0x78797a)

  const p=new T.BufferAttribute(new Float32Array(section.length*6),3).setUsage(T.DynamicDrawUsage)
  geometry.setAttribute('position',p)
  geometry.setAttribute('color',new T.Float32BufferAttribute([...colors,...colors],3))
  geometry.setIndex([...index,...index.map(i=>i+section.length)])
  const material=new T.MeshStandardMaterial({vertexColors:true,metalness:.48,roughness:.36,side:T.DoubleSide})
  const mesh=new T.Mesh(geometry,material)
  mesh.name='Twin windscreen wipers'
  mesh.frustumCulled=false
  parent.add(mesh)
  let last
  function pose(turns=0){
    const a=sweepAngle(turns)
    if(a===last)return
    last=a
    const c=Math.cos(a),s=Math.sin(a)
    let i=0
    for(const pivot of pivots)for(const [u,v,z] of section){
      const [x,y,d]=glass(pivot+u*c-v*s,pivotY+u*s+v*c,z)
      p.setXYZ(i++,x,y,d)
    }
    p.needsUpdate=true
    geometry.computeVertexNormals()
  }
  pose()
  return pose
}
