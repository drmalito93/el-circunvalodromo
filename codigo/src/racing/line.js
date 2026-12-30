import {clamp} from '../stages.js'

// The way round a circuit that bends the least, between edges a car of a given
// width can reach, and how fast each car can take it. Both come from the road
// itself, so a new circuit needs no recorded laps.
const step=2,tightest=7.5
const lines=new WeakMap()
export function racingLine(circuit,halfWidth=.85){
  const width=Math.ceil(halfWidth*10)/10
  let known=lines.get(circuit)
  if(!known)lines.set(circuit,known=new Map())
  if(!known.has(width))known.set(width,relax(circuit,width))
  return known.get(width)
}
function relax(circuit,halfWidth){
  const n=Math.round(circuit.length/step),spacing=circuit.length/n
  const x=new Float64Array(n),z=new Float64Array(n),nx=new Float64Array(n),nz=new Float64Array(n)
  const lo=new Float64Array(n),hi=new Float64Array(n),d=new Float64Array(n),slope=new Float64Array(n),bank=new Float64Array(n)
  for(let i=0;i<n;i++){
    const p=circuit.sample(i*spacing),room=halfWidth+.4
    x[i]=p.x;z[i]=p.z;nx[i]=Math.cos(p.heading);nz[i]=Math.sin(p.heading);slope[i]=p.slope;bank[i]=p.bank
    lo[i]=Math.min(0,room-p.left);hi[i]=Math.max(0,p.right-room)
  }
  const px=i=>x[(i+n)%n]+nx[(i+n)%n]*d[(i+n)%n],pz=i=>z[(i+n)%n]+nz[(i+n)%n]*d[(i+n)%n]
  // Coordinate descent on the squared second differences, coarse to fine. The
  // weights keep it from saving bend by merely shortening the way.
  const weight=new Float64Array(n)
  for(const stride of [32,16,8,4,2,1]){
    const m=Math.floor(n/stride),at=k=>((k%m+m)%m)*stride
    for(let round=0;round<70;round++){
      if(round%7===0)for(let k=0;k<m;k++){
        const a=at(k-1),b=at(k+1)
        weight[at(k)]=Math.max(.5,Math.hypot(px(b)-px(a),pz(b)-pz(a))/(2*stride))**-3
      }
      for(let k=0;k<m;k++){
        const i=at(k),a=at(k-1),b=at(k+1),e=at(k-2),f=at(k+2),u=weight[a],v=weight[i],w=weight[b],sum=u+4*v+w
        const tx=(u*(2*px(a)-px(e))+2*v*(px(a)+px(b))+w*(2*px(b)-px(f)))/sum-x[i]
        const tz=(u*(2*pz(a)-pz(e))+2*v*(pz(a)+pz(b))+w*(2*pz(b)-pz(f)))/sum-z[i]
        d[i]=clamp(tx*nx[i]+tz*nz[i],lo[i],hi[i])
      }
    }
    if(stride>1)for(let k=0;k<m;k++){
      const i=k*stride,last=k===m-1,j=last?n:i+stride,end=d[last?0:j]
      for(let q=i+1;q<j;q++)d[q]=clamp(d[i]+(end-d[i])*(q-i)/(j-i),lo[q],hi[q])
    }
  }
  const bend=new Float64Array(n),run=new Float64Array(n)
  const measure=()=>{for(let i=0;i<n;i++){
    const ax=px(i)-px(i-2),az=pz(i)-pz(i-2),bx=px(i+2)-px(i),bz=pz(i+2)-pz(i),a=Math.hypot(ax,az),b=Math.hypot(bx,bz)
    bend[i]=2*(ax*bz-az*bx)/Math.max(.01,a*b*Math.hypot(ax+bx,az+bz))
    run[i]=Math.hypot(px(i+1)-px(i),pz(i+1)-pz(i))
  }}
  measure()
  // No car turns on the spot. Open out the hairpins as far as the road allows.
  for(let round=0;round<60;round++){
    const push=new Map()
    for(let i=0;i<n;i++)if(Math.abs(bend[i])>1/tightest)for(let k=-5;k<=5;k++){
      const j=(i+k+n)%n,by=-Math.sign(bend[i])*.12*Math.cos(k*Math.PI/12)**2
      if(Math.abs(by)>Math.abs(push.get(j)??0))push.set(j,by)
    }
    if(!push.size)break
    for(const [j,by] of push)d[j]=clamp(d[j]+by,lo[j],hi[j])
    measure()
  }
  return {n,spacing,offset:d,lo,hi,bend,run,slope,bank}
}
// Read a table of the line at any distance, also before the start.
export function along(line,table,s){
  const u=s/line.spacing,i=Math.floor(u),t=u-i,{n}=line,k=((i%n)+n)%n
  return table[k]+(table[k+1===n?0:k+1]-table[k])*t
}
// Speed to hold at each point: what the tyres carry through the bend, less what
// must be shed for the bends after it. Two turns of the circuit close the loop.
export function paceTable(line,{lateral,brake,top=60}){
  const {n,bend,slope,bank,run}=line,v=new Float64Array(n)
  for(let i=0;i<n;i++){
    // In a hairpin the front tyres give up long before the sum does.
    const lock=1-.3*clamp((Math.abs(bend[i])-.07)/.08,0,1)
    const grip=Math.max(1.5,lateral*lock-9.81*bank[i]*Math.sign(bend[i]))
    v[i]=Math.min(top,Math.sqrt(grip/Math.max(1e-5,Math.abs(bend[i]))))
  }
  for(let i=2*n-1;i>=0;i--){
    const k=i%n,next=v[(k+1)%n],used=Math.min(1,next*next*Math.abs(bend[k])/lateral)
    const slow=Math.max(.8,brake*Math.sqrt(1-.85*used*used)+9.81*slope[k])
    v[k]=Math.min(v[k],Math.sqrt(next*next+2*slow*run[k]))
  }
  return v
}
