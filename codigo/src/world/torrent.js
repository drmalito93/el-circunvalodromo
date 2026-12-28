import {clamp,point,mix,smooth,noise} from './core.js'

// Cross the road in a stone-lined culvert. Positive offset is the uphill
// side. Each row gives the horizontal run, line of the channel, water
// level relative to the deck and half width of the wetted bed (metres).
const ledges=[
  [-45,5.1,-23.8,1.08],[-36,4.7,-23.1,1.63],[-28,.26,-21.5,1.1],
  [-21,-2.89,-15.8,1.16],[-16,-3.11,-9.6,1.31],[-12,-.57,-7.2,1.55],
  [-10,-.18,-4.65,.99],[-8,.094,-2.6,1.06],[-6,0,-2.3,.96],
  [5.43,0,-1.73,.98],[7.33,.16,-1.52,1.49],[8.49,.12,-1.05,1.83],
  [10.33,.62,.22,1.24],[11.68,.54,.73,1.99],[12.15,.42,1.29,1.7],
  [13.51,.1,6.39,1.36],[14.12,-.31,6.84,1.96],[16.4,-1.86,7.27,1.57],
  [17.6,-2.4,8.05,1.65],[19.82,-2.44,8.29,2.38],[20.41,-2.27,8.79,1.94],
  [21.72,-1.58,13.47,1.67],[22.08,-1.49,13.93,1.58],[24.97,.71,14.6,1.48],
  [26.44,2.95,15.92,1.54],[28.16,4.47,16.56,2.1],[30.1,4.76,16.85,2.57],
  [31.3,4.61,18.14,2.16],[33.84,4.16,26.43,1.27],[35.46,3.55,27.28,1.12],
  [39.78,-1.66,28.99,1.86],[41.94,-2.17,29.52,1.74],[46.9,-2.1,34.41,1.13],
  [49.3,-1.23,35.63,1.11],[56.26,.24,39.46,1.57],[65.1,-4.15,44.78,1.02],
  [81,-6.81,54.44,.72]
]

const cache=new WeakMap()
export function torrent(track){
  if(cache.has(track))return cache.get(track)
  const frame={...track.sample(track.falls),bank:0,slope:0}
  const a=Math.cos(frame.heading),b=Math.sin(frame.heading)
  const project=(u,v,h)=>point(frame,u,h,v)
  function profile(u){
    let low=0,high=ledges.length-1
    while(high-low>1){
      const k=(low+high)>>1
      if(ledges[k][0]>u)high=k
      else low=k
    }
    const l=ledges[low],r=ledges[high],t=clamp((u-l[0])/(r[0]-l[0]))
    const y=mix(l[2],r[2],t)
    const v=mix(l[1],r[1],t)
    const width=mix(l[3],r[3],t)
    const grade=(r[2]-l[2])/(r[0]-l[0])
    return {u,v,y,width,grade}
  }
  function relative(x,z){
    const dx=x-frame.x,dz=z-frame.z
    const u=a*dx+b*dz,v=b*dx-a*dz
    if(Math.abs(v)>26||u< -48||u>83)return
    const p=profile(u)
    p.cross=v-p.v
    return p
  }
  function clear(x,z,room=0){
    const p=relative(x,z)
    return !!p&&Math.abs(p.cross)<p.width+.59+room
  }
  function carve(x,z,h){
    const p=relative(x,z)
    if(!p)return h
    const {u,y,cross,width,grade}=p
    const edge=Math.abs(cross)-width
    if(edge>9.7)return h
    const fade=smooth(4.96,5.87,Math.abs(u))*smooth(-45,-35,u)*(1-smooth(63,80,u))
    if(!fade)return h
    const lip=smooth(-.29,.87,edge)
    const wet=frame.y+y
    const rock=noise(x*.73,z*1.12)
    const cut=.63+.43*grade
    const height=wet+mix(-cut,1.13+1.6*rock,lip)
    const gorge=mix(height,h,smooth(.52,9.7,edge))
    return mix(h,gorge,fade)
  }
  const rows=[]
  let length=0,time=0
  for(let i=ledges.length-1;i>0;i--){
    const from=ledges[i],to=ledges[i-1]
    const n=Math.ceil(Math.hypot(...to.slice(0,3).map((v,j)=>from[j]-v))/.108)
    for(let j=0;j<n;j++){
      const p=profile(mix(from[0],to[0],j/n))
      const q=project(p.u,p.v,p.y)
      const prev=rows.at(-1)
      if(prev){
        const d=q.distanceTo(prev.center)
        const steep=Math.abs(prev.y-p.y)/d
        const speed=Math.min(11,1.44+steep*6.86)
        length+=d
        time+=d/speed
      }
      rows.push({...p,center:q,length,time})
    }
  }
  const pools=[11.6,19.81,29.99,41.72].map(u=>profile(u))
  const model={rows,frame,pools,carve,relative,clear,project,profile}
  cache.set(track,model)
  return model
}

// Keep the rush of water tied to the rock face as the car yaws. The
// stone culvert also radiates a little bass from its valley outlet.
export function cascadeSound(v){
  const at=v.track?.falls
  if(!at||Math.abs(v.s-at)>161)return {left:0,right:0}
  const {pools,project}=torrent(v.track)
  const p=v.track.sample(v.s)
  const q=point(p,v.offset||0,1.11)
  const dx=Math.cos(p.heading+(v.yaw||0)),dz=Math.sin(p.heading+(v.yaw||0))
  let l=0,r=0
  function tap(u,x,y,strength){
    const source=project(u,x,y).sub(q)
    const d=source.length()
    const f=strength*(1-smooth(56,114,d))/(1+.00274*d*d)
    const pan=.86*(dx*source.x+dz*source.z)/Math.max(1,d)
    l+=f*(1-pan)
    r+=f*(1+pan)
  }
  for(const a of pools)tap(a.u,a.v,a.y,.48)
  tap(-8,0,-2.6,.232)
  return {left:l*.69,right:r*.69}
}
