import * as T from 'three'
import {joints} from './tailoring.js'
import {clamp,mix,smooth,TAU} from './core.js'
const V=T.Vector3,M=T.Matrix4
const {sin,cos,atan2,abs,sqrt}=Math
const tilt=(a,b)=>atan2(sin(b-a),cos(b-a))
const rot=new T.Euler(0,0,0,'YXZ')
const zero=new V(),scale=new V(),axis=new V(),forward=new V(),right=new V(),pole=new V()
const knee=new V(),hip=new V(),ankle=new V(),shoulder=new V(),elbow=new V(),wrist=new V()
const frame=new M(),torso=new M(),skull=new M(),palm=new M(),jacket=new V(),centre=new V()
const shift=new V(),object=new V(),aim=new V(),axes=new M()
const vector=(n)=>new V(...joints[n]).multiplyScalar(.001)
const rest=joints.map((_,n)=>vector(n))
const inverse=rest.map(p=>new M().makeTranslation(-p.x,-p.y,-p.z))

export function jointPalette(){
  // World transforms are solved in one pass. No nested scene nodes need to
  // be reparented when the camera drops to the photographer's chest.
  return new T.Skeleton(joints.map(()=>new T.Bone()),inverse)
}
function joint(rig,i,matrix,at){
  matrix.setPosition(at)
  rig.bones[i].matrixWorld.copy(matrix)
}
function orient(rig,n,a,pitch,yaw,roll,size){
  frame.makeRotationFromEuler(rot.set(pitch,yaw,roll))
  frame.scale(scale.setScalar(size))
  joint(rig,n,frame,a)
}
function span(rig,n,a,b,size,length,dir){
  axis.subVectors(a,b)
  const d=axis.length()
  axis.normalize()
  right.set(cos(dir),0,-sin(dir))
  forward.crossVectors(right,axis)
  if(forward.lengthSq()<.001)forward.set(sin(dir),0,cos(dir))
  forward.normalize()
  right.crossVectors(axis,forward).normalize()
  frame.makeBasis(right,axis,forward)
  frame.scale(scale.set(size,d/length,size))
  joint(rig,n,frame,a)
}
function bend(root,tip,a,b,elbow){
  axis.subVectors(tip,root)
  const d=axis.length()
  axis.normalize()
  const t=(a*a-b*b+d*d)/Math.max(.001,2*d)
  pole.addScaledVector(axis,-pole.dot(axis)).normalize()
  elbow.copy(root).addScaledVector(axis,t).addScaledVector(pole,sqrt(Math.max(.00002,a*a-t*t)))
}

// One full gait in metres relative to the hips, with toe-off and an
// airborne recovery. Phase comes from the actual distance travelled.
const stride=[
  [.384,0,-.17],[.178,0,0],[-.031,0,0],[-.24,.006,.09],
  [-.436,.071,.51],[-.541,.182,1.04],[-.497,.306,1.29],
  [-.306,.327,1.21],[-.093,.246,.94],[.143,.156,.53],
  [.325,.113,.11],[.414,.062,-.14]
]
const poses=[0,0,0]
function cycle(t){
  const u=t*12,i=Math.floor(u),f=u-i
  for(let k=0;k<3;k++){
    const a=stride[(i+11)%12][k],b=stride[i][k],c=stride[(i+1)%12][k],d=stride[(i+2)%12][k]
    poses[k]=b+.5*f*(c-a+f*(2*a-5*b+4*c-d+f*(3*(b-c)+d-a)))
  }
  return poses
}

function legs(rig,a,size,kind,rate,gait,yaw,node,ground,near){
  const co=cos(yaw),si=sin(yaw)
  const width=kind.marshal?.114:.096+.031*kind.stance
  const restStep=.042+.068*kind.stance
  for(const s of [-1,1]){
    const j=s<0?6:12
    const phase=(gait+(s===1?.5:0))%1
    const [z,y,pitch]=cycle(phase)
    const dx=size*s*mix(width,.082,rate)
    const dz=size*mix(-restStep*s,z,rate)
    ankle.set(a.x+dx*co+dz*si,0,a.z-dx*si+dz*co)
    const floor=near?ground(ankle.x,ankle.z):a.y
    ankle.y=floor+size*(.084+rate*y)
    hip.copy(rest[j]).applyMatrix4(rig.bones[0].matrixWorld)
    pole.set(si+.117*s*co,0,co-.117*s*si)
    bend(hip,ankle,.439*size,.429*size,knee)
    span(rig,j,hip,knee,size,.439,yaw)
    span(rig,j+1,knee,ankle,size,.429,yaw)
    const slope=clamp(node.sx*si+node.sz*co,-.5,.5)
    orient(rig,j+2,ankle,pitch*rate-slope*(1-rate),yaw+.143*s*(1-rate),
      clamp(node.sx*co-node.sz*si,-.42,.42)*(1-rate),size)
  }
}
function arms(rig,p,a,kit,speed,cycle,cheer,t,yaw,size,focus){
  const camera=p.role==='camera'
  const leader=kit.marshal
  const co=cos(yaw),si=sin(yaw)
  if(camera||leader){
    shift.set(-.03,.024,.185).applyMatrix4(torso)
    if(camera){
      object.set(-.032,.121,.189).applyMatrix4(skull)
      object.lerp(shift,1-focus)
      frame.copy(skull)
      joint(rig,15,frame,object)
    }else{
      object.set(.192,.031,.247).applyMatrix4(torso)
      orient(rig,15,object,.61,yaw-.234,.074,size)
    }
  }
  for(const s of [-1,1]){
    const j=s<0?3:9
    const movement=s*sin(cycle*TAU-.078)
    const carrying=camera||leader&&s>0
    const wave=cheer*(p.role==='wave'&&s>0||p.role==='start'&&s<0?1:0)
    const lift=smooth(.03,.78,wave)
    shoulder.set(.179*s*kit.size,.202+.042*lift,.006+.027*focus*Number(camera)).applyMatrix4(torso)
    const crossed=kit.belt&&s===1&&!leader&&!camera
    const offset=.026*sin(t*1.12+p.seed)
    if(carrying){
      if(camera)wrist.set(s*.091,-.07,.004).applyMatrix4(rig.bones[15].matrixWorld)
      else wrist.set(.073,-.098,-.041).applyMatrix4(rig.bones[15].matrixWorld)
    }else{
      const swing=sin(t*5.96+p.step*11)
      const fx=crossed?.148:.232*kit.size+.012*kit.stance
      const fy=crossed?-.094:-.327+offset*.37
      const fz=crossed?.149:.114+offset
      wrist.set(s*mix(fx,.418+.102*swing,lift),
        mix(fy,.696+.018*cos(t*6.23),lift),mix(fz,.153+.057*cos(t*5.89),lift))
        .applyMatrix4(torso)
    }
    aim.set(s*(.154+.042*cos(cycle*TAU)),.095+.185*movement,.258+.255*movement)
      .applyMatrix4(torso)
    if(!carrying)wrist.lerp(aim,speed)
    axis.subVectors(wrist,shoulder)
    if(axis.length()>.557*size)wrist.copy(shoulder).addScaledVector(axis.normalize(),.557*size)
    const out=s*(.32+.63*lift+.23*speed)
    if(camera)pole.set(co*s*.73+si*.45,-1.21,-si*s*.73+co*.45)
    else pole.set(co*out-si,-.62-lift-.282*speed,-si*out-co)
    bend(shoulder,wrist,.302*size,.264*size,elbow)
    span(rig,j,shoulder,elbow,size,.302,yaw)
    span(rig,j+1,elbow,wrist,size,.264,yaw)
    if(carrying){
      orient(rig,j+2,wrist,camera?-2.74:-2.1,yaw+s*.24,-s*.13,size)
    }else{
      palm.copy(rig.bones[j+1].matrixWorld)
      joint(rig,j+2,palm,wrist)
    }
  }
}

export function animatePerson(rig,p,a,kit,group,car,t,ground,near){
  const dx=car.x-a.x,dz=car.z-a.z
  const distance=Math.hypot(dx,dz)
  const phase=p.step*TAU
  const rate=smooth(.16,3.8,a.speed)
  const gait=(p.step+a.walked/2.5)%1
  const attention=1-smooth(24,78,distance)
  const idle=sin(t*.76+phase)
  const watch=a.look??tilt(a.yaw,atan2(dx,dz))
  const yaw=a.yaw+clamp(watch,-.64,.64)*attention*(1-rate)
  const size=kit.length
  const sway=(.018*idle+.014*cos(phase))*(1-rate)-.021*rate*cos(gait*TAU)
  const bounce=rate*(.055+.036*sin(2*gait*TAU-.25))
  const stand=(near?ground(a.x,a.z):a.y)
  const y=stand+size*(.929-bounce+.005*sin(1.7*t+phase))
  centre.set(a.x+cos(yaw)*sway,y,a.z-sin(yaw)*sway)
  const pelvis=yaw-.135*rate*sin(gait*TAU)
  orient(rig,0,centre,.063*rate,pelvis,-.024*idle,size)
  const turn=yaw+.168*rate*sin(gait*TAU)+.039*idle
  const lean=.035+.018*idle+.276*rate
  jacket.set(0,.286,0).applyMatrix4(rig.bones[0].matrixWorld)
  orient(rig,1,jacket,lean,turn,.02*cos(phase)-.055*rate*sin(TAU*gait),size)
  torso.copy(rig.bones[1].matrixWorld)
  const face=yaw+clamp(watch+a.yaw-yaw,-1.08,1.08)*attention*(1-.83*rate)+.047*idle
  const nod=clamp(atan2(y+size*.7-car.y-.81,distance),-.31,.5)
  const focus=smooth(3.2,9,distance)*(1-smooth(45,76,distance))*(1-rate)*(1-smooth(.94,1.43,abs(watch)))
  shift.subVectors(rest[2],rest[1]).applyMatrix4(torso)
  orient(rig,2,shift,.024+nod*attention+.026*sin(t*2.32+phase)+.082*rate,face,.033*idle,size)
  skull.copy(rig.bones[2].matrixWorld)
  const cheer=(1-rate)*(1-smooth(12,48,distance))*smooth(-.54,.26,sin(t*1.35+phase)+.54)
  legs(rig,a,size,kit,rate,gait,yaw,group.nodes[a.node],ground,near)
  arms(rig,p,a,kit,rate,gait,cheer,t,yaw,size,focus)
}
