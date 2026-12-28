// The untimed roads visible from the controls. Stations extend beyond
// the special stage, with a different turn into and out of each valley.
// Turn relative to stage bearing, lead, arc length, grade after the crest.
const turnoffs={
  balea:[[-62,21,76,.046],[74,28,69,-.024]],
  santa:[[58,23,61,-.027],[-66,29,71,-.063]],
  bicaz:[[42,36,68,.069],[38,27,82,-.118]],
  dobrogea:[[-55,28,102,.071],[65,56,143,-.114]],
  apuseni:[[69,17,78,.112],[-71,23,101,-.115]]
}
export const liaisonLength=182
const smooth=x=>x<=0?0:x>=1?1:x*x*(3-2*x)
export function liaison(id,end,direction){
  const [degrees,lead,arc,exiting]=turnoffs[id][direction<0?0:1]
  const angle=degrees*Math.PI/180
  const samples=[end]
  // Integrate in metre steps, traversing the approach in reverse. The
  // grade change is gradual so a view from the car loses the surface
  // over the crown of the hill before the final visible road vertex.
  for(let i=1;i<=liaisonLength+44;i++){
    const t=(i-lead)/arc
    const a=samples[i-1],s=end.s+i*direction
    const heading=end.heading+angle*smooth(t)
    const curvature=t>0&&t<1?direction*angle*6*t*(1-t)/arc:0
    const h=(a.heading+heading)/2
    let slope=end.slope+(exiting-end.slope)*smooth((i-12)/67)
    if(id==='apuseni'&&direction<0)slope-=.148*smooth((i-9)/35)*(1-smooth((i-56)/51))
    if((id==='bicaz'||id==='dobrogea')&&direction<0)
      slope-=(id==='dobrogea'?.105:.055)*smooth((i-10)/29)*(1-smooth((i-47)/38))
    const y=a.y+direction*(slope+a.slope)*.5
    const x=a.x+direction*Math.sin(h),z=a.z-direction*Math.cos(h)
    samples.push({s,x,y,z,slope,bank:-1.35*curvature,curvature,heading})
  }
  return samples
}
