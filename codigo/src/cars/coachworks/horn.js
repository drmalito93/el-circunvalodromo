import * as T from 'three'
import {axial,block,canvasMap,group,mesh,ring,tube} from '../dacia1300/cabParts.js'

// A moulded spoke flares at the rim, curves away behind the horn and
// carries shallow grooves on the coupe. The physical grip circle is common
// to the crew's IK and the three steering wheels.
function arm(wheel,m,angle,truck,bottom){
  const spoke=group(wheel,0,0,-.013,0,0,angle)
  const shape=new T.Shape()
  const a=truck?.06:.031,b=truck?.028:.022,c=truck?.055:.043
  shape.moveTo(.012,-a)
  shape.bezierCurveTo(.074,-a,.098,-b,.135,-b)
  shape.quadraticCurveTo(.163,-b,.177,-c)
  shape.lineTo(.18,c)
  shape.quadraticCurveTo(.16,b,.135,b)
  shape.bezierCurveTo(.095,b,.073,a,.012,a)
  shape.closePath()
  const geometry=new T.ExtrudeGeometry(shape,{depth:.014,bevelSize:.004,bevelThickness:.0042,bevelSegments:3,curveSegments:12})
  const {position,uv}=geometry.attributes
  for(let i=0;i<position.count;i++){
    const x=position.getX(i)
    uv.setXY(i,x,position.getY(i))
    position.setZ(i,position.getZ(i)+.004*(1-x/.19))
  }
  geometry.computeVertexNormals()
  mesh(spoke,geometry,truck?m.padded:m.rubber)
  if(truck)return
  for(let j=0;j<3;j++){
    const x=.067+j*.027
    const z=.018+.004*(1-x/.19)
    const y=.0255-.0012*j
    const rib=[[x,-y,z],[x+(bottom?.002:.014),0,z],[x,y,z]]
    tube(spoke,m.black,.0026,rib,6,6)
    tube(spoke,m.padded,.0017,rib.map(([x,y,z])=>[x-.0034,y,z+.0008]),6,6)
  }
  block(spoke,m.black,.003,.048,.0012,.144,0,.0196,.00055)
}

function utilityPad(wheel,m){
  const shape=new T.Shape()
  shape.moveTo(-.07,.037)
  shape.bezierCurveTo(-.01,.041,.07,.041,.072,.032)
  shape.bezierCurveTo(.086,.004,.039,-.04,0,-.041)
  shape.bezierCurveTo(-.037,-.041,-.086,.008,-.07,.037)
  for(const [z,d,bevel,mat] of [[-.004,.015,.008,m.bakelite],[.014,.005,.006,m.padded]]){
    const g=new T.ExtrudeGeometry(shape,{depth:d,bevelThickness:.005,bevelSize:bevel,bevelSegments:4,curveSegments:16})
    mesh(wheel,g,mat,0,0,z)
  }
  const map=canvasMap(448,170,c=>{
    c.lineWidth=7
    c.textAlign='center'
    c.font='bold 68px sans-serif'
    for(const [y,col] of [[5,'#aaaba9'],[0,'#1c2024'],[2,'#65686c']]){
      c.fillStyle=c.strokeStyle=col
      c.beginPath()
      c.ellipse(224,y+82,213,74,0,0,Math.PI*2)
      c.stroke()
      c.fillText('DACIA',224,y+108)
    }
  })
  mesh(wheel,new T.PlaneGeometry(.088,.032),new T.MeshStandardMaterial({map,alphaTest:.39,roughness:.7}),0,.002,.0245)
  // Palm grips moulded into the upper shoulders of the utility wheel.
  for(const s of [-1,1]){
    const path=(a,r)=>[s*r*Math.cos(a),r*Math.sin(a),0]
    tube(wheel,m.padded,.0165,Array.from({length:11},(_,i)=>path(.12+i*.045,.189)),22,14)
    for(let i=0;i<14;i++)for(let j=0;j<3;j++){
      const a=.152+i*.029+(j%2)*.0145
      const [x,y]=path(a,.183+j*.006)
      axial(wheel,m.rubber,.0014,.0016,x,y,j===1?.0163:.015,.0021,7)
    }
  }
}

export function mouldedWheel(wheel,m,truck,crest){
  const resin=m.padded.clone()
  resin.color.setHex(truck?0x2d3034:0x1e1f22)
  resin.roughness=truck?.53:.36
  const rim=mesh(wheel,new T.TorusGeometry(.189,truck?.015:.0131,18,144),resin)
  rim.scale.z=1.13
  ring(wheel,m.black,truck?.174:.176,.00062,0,0,0,144)
  for(const a of [0,Math.PI,-Math.PI/2])arm(wheel,m,a,truck,a<0)
  axial(wheel,m.black,.058,.032,0,0,-.005,.046)
  if(truck){
    utilityPad(wheel,m)
  }else{
    axial(wheel,m.padded,.055,.015,0,0,.015,.058)
    for(let i=0;i<7;i++)ring(wheel,resin,.039+i*.0022,.0014,0,0,.023)
    axial(wheel,resin,.038,.007,0,0,.023,.04)
    ring(wheel,m.graphite,.037,.0008,0,0,.026)
    mesh(wheel,new T.PlaneGeometry(.035,.035),crest(),0,0,.0268)
  }
}
