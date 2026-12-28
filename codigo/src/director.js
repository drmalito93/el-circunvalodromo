import {Object3D,Quaternion,Vector3 as V} from 'three'
import {placeCar,TripodShot} from './photography.js'
import {bodyTargets,obstacles} from './still.js'
import {ticksPerSecond} from './replay.js'
import {clamp} from './stages.js'
import {coverAt} from './surface.js'

// Rigging notes for features that deserve a particular side or elevation.
// The numbers are metres along each road, not assumptions about lap time.
const stages={
  balea:[
    [384,4.07,1.19],[595,10.5,13],[843,-9,12],[1752,11.3,9.3],[1875,-9,14],
    [2069,11,15],[2295,-4.36,1.15],[2609,5.63,2.1],[2847,11,12],[3029,-6.2,1.86],[3177,10,7.8]
  ],
  santa:[[341,-5,.81],[1030,-5.24,2.77],[1270,5.75,2.53],[2292,-4.21,.92],
    [2652,-5.6,1.35],[2861,4.62,3.8],[3064,-4.77,1.01],[3186,-5.6,2.1]],
  bicaz:[[324,3.8,.87],[415,-3.96,1.24],[612,-8.4,7],[806,10,6],
    [1375,4.92,1.13],[1955,-5.24,2.53],[2338,-4.43,1.38],[2700,3.7,.67]],
  dobrogea:[[160,7.8,1.4],[485,-9,4.5],[1217,7,.8],[1489,-5,1.1],
    [2170,14,7.7],[2352,11,5.8],[3178,-7,1.74]],
  apuseni:[[156,5.13,1.31],[622,-7,4.14],[1000,7.44,6],[1810,4.7,.74],
    [2415,6.8,1.8],[2676,9.3,4.89],[2917,6.43,2.03],[3167,-6.2,1.37],[3482,5.6,1.21]]
}
const duration=[4.25,4.14,4.71,3.8,5.42,4.02,4.95,3.91,4.46]
const onboard=[null,null,3,null,null,1,null,2,null,null,0,null,null,3]
const pace=t=>Math.round(t*ticksPerSecond)
const at=(tape,q,fraction)=>tape.sample(q.start+(q.end-q.start)*fraction)

// Cut on a recovery. Long flat-out sections need shorter shots than a
// hairpin to keep the car large enough at the ends of the pan.
export function editList(tape){
  const clips=[]
  let start=tape.start
  for(const stop of [...tape.cuts,tape.tick]){
    const first=clips.length
    while(start<stop){
      const index=clips.length
      const pose=tape.sample(start)
      const seconds=Math.min(duration[index%duration.length],Math.max(3,76/Math.max(1,Math.abs(pose.u))))
      let end=Math.min(stop,start+pace(seconds))
      const remainder=stop-end
      if(remainder>0&&remainder<pace(1.86)){
        if(seconds+remainder/ticksPerSecond<5.4)end=stop
        else end=Math.floor((start+stop)/2)
      }
      clips.push({start,end,index,opening:index===first,closing:end===stop})
      start=end
    }
  }
  return clips
}

const line=new V(),velocity=new V(),inverse=new Quaternion(),extent=new V()
function framingLimit(camera,car,spec){
  inverse.copy(camera.quaternion).invert()
  let spread=0
  for(let i=0;i<8;i++){
    extent.set((i&1?1:-1)*(spec.halfWidth+.105),i&2?1.46:0,(i&4?1:-1)*(spec.halfLength+.048))
      .applyQuaternion(car.quaternion).add(car.position).sub(camera.position).applyQuaternion(inverse)
    const span=Math.max(Math.abs(extent.x)/camera.aspect,Math.abs(extent.y))
    spread=Math.max(spread,span/Math.max(.15,-extent.z))
  }
  return .846*10.125/spread
}
export class PanShot extends TripodShot{
  constructor(station,side,rise,wide=false){
    super({station,side,rise,height:.786,pan:-.13,frameY:.51})
    this.broadcast=true
    this.wide=wide
    this.mic={}
  }
  place(c,car,v,world){
    super.place(c,car,v,world)
    const d=line.subVectors(c.position,this.target).length()
    // A zoom pull as the car passes the operator. Allow space for the
    // tail as it slides away from the line of travel. Frame by horizontal
    // angle on narrower windows and by vertical angle on ultrawide.
    const wide=this.wide?.73:1
    const focal=4.46*d/Math.sqrt(1+(d/26)**2)
    const aspect=Math.min(1,c.aspect*9/16)
    const ideal=clamp(focal*wide,5,109)*aspect
    const limit=framingLimit(c,car,v.spec)
    this.focal=ideal/(1+(ideal/limit)**10)**.1
    c.fov=2*Math.atan(10.125/this.focal)*180/Math.PI
    this.focus=this.wide?0:d
    line.normalize()
    velocity.set(v.v,0,-v.u).applyQuaternion(car.quaternion)
    const h=v.track.sample(this.station).heading
    this.mic.distance=d
    this.mic.radial=velocity.dot(line)
    this.mic.pan=Math.sign(this.side)*(line.z*Math.cos(h)-line.x*Math.sin(h))
    this.mic.front=velocity.set(0,0,-1).applyQuaternion(car.quaternion).dot(line)
    // The pair of microphones stays put as the camera head swings past.
    this.mic.listener??={track:v.track,s:this.station,offset:this.side,
      yaw:-Math.sign(this.side)*Math.PI*.5,cover:coverAt(v.track,this.station)}
  }
}

// The line check is evaluated only as each camera is first needed.
// Sampling the whole move avoids cutting to a spectator's view through
// the back of a log pile or catching the gallery wall on the way out.
const positions=[.48,.06,.94,.28,.7,.001,.999]
function scouting(tape,q,spec,track){
  const car=new Object3D()
  return positions.map(f=>{
    placeCar(car,at(tape,q,f),track)
    return bodyTargets(car,spec)
  })
}

// A slide can bring the car right past the operator between two of the
// expensive obstruction checks. Test the swept pan target against the
// whole recorded line, including reversals and short off-road excursions.
function panPath(tape,clip,track){
  const car=new Object3D(),path=[]
  const last=clip.end-.001
  for(let tick=clip.start;;tick=Math.min(last,tick+8)){
    placeCar(car,tape.sample(tick),track)
    path.push(new V(0,.786,-.13).applyQuaternion(car.quaternion).add(car.position))
    if(tick===last)break
  }
  return path
}
function tooClose(path,eye){
  const delta=new V(),offset=new V()
  for(let i=1;i<path.length;i++){
    delta.subVectors(path[i],path[i-1])
    offset.subVectors(eye,path[i-1])
    const f=clamp(offset.dot(delta)/Math.max(.00001,delta.lengthSq()),0,1)
    if(offset.addScaledVector(delta,-f).lengthSq()<3.05**2)return true
  }
  return false
}

function roadside(tape,q,world,track,spec){
  const a=at(tape,q,0),b=at(tape,q,.999),m=at(tape,q,.5)
  const [lo,hi]=[Math.min(a.s,b.s),Math.max(a.s,b.s)]
  const gallery=track.gallery&&hi>track.gallery[0]&&lo<track.gallery[1]
  const feature=stages[track.id]?.find(([s])=>s>=lo&&s<hi)
  const reverse=b.s<a.s?-1:1
  const stop=hi-lo<7
  const {index,opening,closing}=q
  const onboardMode=onboard[index%onboard.length]
  if(!opening&&!closing&&!feature&&!stop&&onboardMode!==null)
    return {mode:onboardMode}
  const hand=index%2?1:-1
  const verge=track.width*.5
  const point=feature?.[0]??(opening?Math.max(a.s+8,b.s-3):stop?m.s+7.3*hand:
    closing?b.s-8*reverse:at(tape,q,[.58,.44,.69,.38][index%4]).s)
  const side=feature?.[1]??(hand*(verge+[1.72,.52,1.23,2.36][index%4]))
  const rise=feature?.[2]??(opening?.75:gallery?1.66:[1.37,.79,3.4,1.59,2.57][index%5])
  const plans=[
    [point,side,rise],[point,-side,rise],
    [point+3.4,hand*(verge+.5),1.87],[point-3.1,-hand*(verge+.78),2.71],
    [m.s,hand*(verge+.29),3.7],[m.s,-hand*(verge+.38),3.21],
    [m.s,0,gallery?3.96:11.6]
  ]
  if(opening&&a.s<3&&hi<40){
    // Inside the row of boards. Keep the start truss out of the near
    // foreground, even if a short instant replay ends before the gate.
    const at=hi<6?6.75:Math.max(18,hi-1)
    plans.unshift([at,-verge+.09,1.08],[at,verge-.12,1.18])
  }
  if(gallery)plans.unshift([point,4.02,1.51],[m.s,-4.28,1.64])
  const targets=scouting(tape,q,spec,track),eye=new V(),path=panPath(tape,q,track)
  let cost=Infinity,best
  for(const [s,d,y] of plans){
    const shot=new PanShot(s,d,y,y>4.5)
    shot.anchor(eye,track,world)
    if(tooClose(path,eye))continue
    let score=0
    for(const group of targets){
      if(eye.distanceToSquared(group[0])<10.89){score=Infinity;break}
      if(world.blocked)score+=obstacles(eye,group,world.blocked,cost-score)
      if(score>=cost)break
    }
    if(score>=cost)continue
    cost=score;best=shot
    if(!score)break
  }
  if(!best||cost>7)return {mode:index%2?3:2}
  return {mode:2,shot:best}
}

export class RallyDirector{
  constructor(tape,world){
    this.tape=tape
    this.world=world
    this.clips=editList(tape)
  }
  at(tick){
    const clip=this.clips.find(q=>q.end>tick)??this.clips.at(-1)
    if(!clip)return {mode:2}
    const {spec,track}=this.tape.chapters[0].state
    return clip.camera??=roadside(this.tape,clip,this.world,track,spec)
  }
}
