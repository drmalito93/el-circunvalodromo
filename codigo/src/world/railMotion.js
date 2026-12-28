import {Vector3,Quaternion} from 'three'
import {clamp,point,smooth} from './core.js'
import {railDeflection} from '../railDamage.js'

const up=new Vector3(0,1,0)
const p=new Vector3(),rot=new Quaternion(),bend=new Quaternion()
const forwards=new Vector3(),normal=new Vector3(),pivot=new Vector3(),shift=new Vector3()

// The ends of adjacent strips share coordinates at rest but no vertices.
// Rotate each torn half around the first surviving post. A small outwards
// rebound is followed by the weight of the steel pulling it down the bank.
function torn(w,k,sign,time){
  const n=k.seam+sign*k.span,t=w.track.sample(n)
  const d=k.side*(w.track.width*.5+1.24)
  const base=point(t,d,.66)
  forwards.set(Math.sin(t.heading),0,-Math.cos(t.heading))
  const across=normal.set(Math.cos(t.heading),0,Math.sin(t.heading)).multiplyScalar(k.side)
  const lip=base.clone().addScaledVector(across,k.span*.83)
  const drop=clamp(base.y-w.ground(lip.x,lip.z)-.23,.42,k.span*.92)
  const elapsed=Math.max(0,time-k.at)
  const angle=(sign>0?1.38:1.55)*(1-Math.exp(-7.3*elapsed)*Math.cos(5.3*elapsed))
  const sag=(Math.asin(drop/k.span)+.028)*smooth(.03,.93,elapsed)+Math.sin(17*elapsed)*.19*Math.exp(-3.2*elapsed)
  const spin=new Quaternion().setFromAxisAngle(up,k.side*sign*angle)
  const tilt=new Quaternion().setFromAxisAngle(forwards,k.side*sag)
  return {base,rotation:spin.premultiply(tilt),age:elapsed}
}

function attach(row,events,time){
  const {s,t,hand}=row
  let dent=0,broken,best=Infinity
  for(const event of events){
    const {hit:k}=event
    if(time<k.at)continue
    if(k.open){
      const d=Math.abs(s-k.seam)
      if(d<best&&d<k.span-1e-5){
        best=d
        broken=event
      }
    }else{
      const age=time-k.at
      dent=Math.max(dent,railDeflection(k,s)*(1-Math.exp(-14*age)*Math.cos(23*age)))
    }
  }
  if(!broken&&!dent)return false
  shift.set(0,0,0)
  pivot.copy(row.centre)
  forwards.set(Math.sin(t.heading),0,-Math.cos(t.heading))
  normal.set(Math.cos(t.heading),0,Math.sin(t.heading))
  if(broken){
    const k=broken.hit
    const sign=best<1e-5?hand:Math.sign(s-k.seam)
    const {base,rotation,age}=sign>0?broken.a:broken.b
    shift.copy(pivot).sub(base).applyQuaternion(rotation).add(base).sub(pivot)
    // Twist about the folded rail, carrying the post, its bolts and lens
    // with it. Both endpoints still meet at every intact splice.
    const tip=(1-best/k.span)**2*smooth(0,.41,age)
    const twist=k.side*tip*(.65+.54*sign)
    rot.copy(rotation).multiply(bend.setFromAxisAngle(forwards,twist))
    shift.y+=tip*(.13*sign-.068)
  }else{
    const side=events[0].hit.side
    shift.addScaledVector(normal,dent*side)
    shift.y=-dent*dent*.55
    rot.setFromAxisAngle(forwards,side*dent*1.04)
  }
  return true
}

function apply(region,events,time){
  for(const part of region.parts){
    if(!part)continue
    const pos=part.g.attributes.position
    part.original??=pos.array.slice()
    pos.array.set(part.original)
  }
  if(events.length){
    for(const row of region.rows){
      if(!attach(row,events,time))continue
      for(let j=0;j<region.parts.length;j++){
        const part=region.parts[j]
        if(!part)continue
        const data=part.g.attributes.position.array
        for(let i=row.first[j];i<row.last[j];i+=3){
          p.fromArray(part.original,i).sub(pivot).applyQuaternion(rot).add(pivot).add(shift).toArray(data,i)
        }
      }
    }
  }
  for(const part of region.parts){
    if(!part)continue
    part.g.attributes.position.needsUpdate=true
    part.g.computeVertexNormals()
    part.g.computeBoundingSphere()
    if(!events.length)part.original=null
  }
}

// Static barriers cost no per-vertex work. Keep one pristine copy of
// each affected region only while a dent or a tear is visible.
export function railMotion(w,regions){
  let current=null,last=-Infinity,until=-Infinity,active=[]
  return (list=[],time=0)=>{
    if(current===list&&(time===last||time>=until&&last>=until))return
    if(current!==list||time<last){
      current=list
      until=-Infinity
      const touched=new Set(active)
      active=[]
      for(const region of regions){
        const hits=list.filter(k=>k.side===region.side&&k.start===region.start&&
          k.station+3*k.step>=region.from&&k.station-3*k.step<=region.to)
        if(!hits.length)continue
        touched.delete(region)
        region.hits=hits
        active.push(region)
        for(const hit of hits)until=Math.max(until,hit.at+1.42)
      }
      for(const region of touched){apply(region,[],time);region.hits=null}
    }
    last=time
    for(const r of active){
      const events=r.hits.map(hit=>hit.open?
        {hit,a:torn(w,hit,1,time),b:torn(w,hit,-1,time)}:{hit})
      apply(r,events,time)
    }
  }
}
