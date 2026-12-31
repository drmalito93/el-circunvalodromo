// Where the road from Yerbabuena ends, its traffic turns right and leaves on
// the Autopista northbound, away from the stage. The axis of that carriageway in
// x, z and metres above the sea, from the land cover and the ground of the
// region called yerbabuena.
const axis=[[4528.5,2225,2567.7],[4523,2238.5,2568.1],[4516.5,2252,2568.6],[4510.5,2264.5,2569.2],[4504.6,2277,2569.5],[4498.5,2290,2569.4],[4492.5,2303,2569.1],[4487,2315.5,2568.6],
  [4482,2328.5,2568.1],[4478,2342,2567.7],[4473.4,2355,2567.5],[4468,2368,2567.4],[4462.5,2381,2567.4],[4458,2394.5,2567.2],[4454,2408,2566.9],
  [4449.4,2421,2566.6],[4443.8,2434,2566.3],[4438.5,2447,2566.2],[4433.5,2460,2566.3],[4428.5,2473,2566.5],[4423,2486,2566.7],[4417,2499,2566.8]]
const half=3.7
// Metres past the turn until its traffic uses the left lane: the cars that turn in
// from the Autopista cross there.
const clear=60
// A line in steps of a metre from the place `p` through the points that follow.
function line(p,datum){
  const points=[[p.x,p.z,p.y],...axis.map(([x,z,y])=>[x,z,y-datum])],n=points.length-1
  const speed=points.map((q,i)=>i?[0,1,2].map(k=>(points[Math.min(n,i+1)][k]-points[i-1][k])/(Math.min(n,i+1)-i+1)):null)
  speed[1]=[0,1,2].map(k=>points[2][k]-points[1][k])
  // The first piece is the bend, longer than the others.
  const first=Math.hypot(points[1][0]-p.x,points[1][1]-p.z)*1.15
  speed[0]=[Math.sin(p.heading)*first,-Math.cos(p.heading)*first,p.slope*first]
  const rows=[[...points[0]]]
  let from=points[0],run=0
  for(let i=0;i<n;i++)for(let j=1;j<=200;j++){
    const t=j/200,u=1-t,stretch=i?1:first/Math.hypot(speed[1][0],speed[1][1])
    const q=[0,1,2].map(k=>(1+2*t)*u*u*points[i][k]+t*u*u*speed[i][k]+t*t*(3-2*t)*points[i+1][k]-t*t*u*speed[i+1][k]*stretch)
    run+=Math.hypot(q[0]-from[0],q[1]-from[1])
    from=q
    if(run>=1){rows.push(q);run-=1}
  }
  let last=p.heading
  const heading=rows.map((q,i)=>{
    const a=rows[Math.max(0,i-1)],b=rows[Math.min(rows.length-1,i+1)],h=Math.atan2(b[0]-a[0],a[1]-b[1])
    return last+=Math.atan2(Math.sin(h-last),Math.cos(h-last))
  })
  return rows.map(([x,z,y],i)=>{
    const a=Math.max(0,i-2),b=Math.min(rows.length-1,i+2)
    return {x,y,z,heading:heading[i],slope:(rows[b][2]-rows[a][2])/(b-a),bank:0,curvature:(heading[b]-heading[a])/(b-a),left:half,right:half}
  })
}
// The same stage, with that way out from the metre `at` on.
export function leaving(track,at){
  const rows=line(track.sample(at),track.datum),{id,length,datum}=track
  return {id,length,datum,land:track.land,twoWay:[track.twoWay[0],at+clear],beyond:at+rows.length-1-length,
    sample(s){
      if(s<at)return track.sample(s)
      const d=Math.min(rows.length-1.001,s-at),i=Math.floor(d),t=d-i,a=rows[i],b=rows[i+1],p={s}
      for(const k in a)p[k]=a[k]+(b[k]-a[k])*t
      return p
    }}
}
