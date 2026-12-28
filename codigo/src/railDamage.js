import {clamp} from './stages.js'

// The collision model and the mesh share exactly the same splice stations.
export function spanSize(start,end){
  const count=Math.ceil((end-start)/3)
  return {count,step:(end-start)/count}
}
export function railAt(v,station,side){
  for(const section of v.rails)
    if(section[2]===side&&station>=section[0]&&station<=section[1])return section
  return null
}
export function railDeflection(dent,station){
  const u=Math.min(1,Math.abs(station-dent.station)/dent.span)
  return dent.depth*(1-u*u)**2
}
export function clearance(v,section,s){
  let d=0
  for(const hit of v.barriers){
    if(hit.start!==section[0]||hit.side!==section[2])continue
    if(hit.open&&Math.abs(hit.seam-s)<hit.span-.29)return Infinity
    if(!hit.open)d=Math.max(d,railDeflection(hit,s))
  }
  return d
}

// A splice can tear only on the exposed side of the alpine road. Posts
// anchored in the avalanche shelter and at the waterfall stay structural.
// The work to move two posts and peel a joint is a game calibration in J.
// Loss depends on the contact speed perpendicular to the beam, so a fast
// shallow sideswipe may only bow it while a slower square hit can tear it.
export function loadRail(v,section,station,normalEnergy,prior){
  if(normalEnergy<470)return null
  const [start,end,side]=section
  const {step}=spanSize(start,end)
  const seam=start+step*Math.round((station-start)/step)
  const gallery=v.track.gallery
  const protectedZone=gallery&&station>gallery[0]-7&&station<gallery[1]+7
  const exposed=v.track.id==='balea'&&!protectedZone&&end-start>50&&
    Math.min(seam-start,end-seam)>=2*step-.008
  const ageing=.5+.5*Math.cos(seam*.32+side)
  const resistance=(20200+5100*ageing)*(1-.68*clamp(prior/.49,0,1))
  const open=exposed&&normalEnergy>=resistance
  const depth=Math.min(exposed?.58:.33,prior+.51*Math.sqrt(normalEnergy/resistance))
  const span=open?2*step:step*(1+clamp(depth*2,.24,1))
  const hit=Object.freeze({at:v.elapsed,station,seam,step,span,depth,start,end,side,open})
  // Copy on write. A prior replay chapter must never see a future hole.
  const keep=v.barriers.filter(k=>k.open||k.start!==start||k.side!==side||Math.abs(k.station-station)>(open?span:.93))
  v.barriers=Object.freeze([...keep,hit])
  if(open){
    // Breakaway consumes finite work. The remainder is available for
    // yaw, downhill travel and the next impact.
    const work=resistance*.64+Math.min(normalEnergy-resistance,90000)*.083
    return 1-Math.sqrt(Math.max(0,1-work/normalEnergy))
  }
  return null
}
