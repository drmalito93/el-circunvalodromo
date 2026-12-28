// Metres from the axle midpoint. Follow the front core's centre
// through the same offset and rotation as each engine installation.
// Water submersion is sampled at the core. Vapour escapes at the top
// tank or the damaged end of its seam and rises in world space.
const core=(x,y,z,cap,vent)=>({x,y,z,cap,vent})
const saloon=core(-.044,.565,-1.87,-.199,.792)
const coupe=core(-.044,.568,-1.7695,-.199,.795)
const utility=core(-.044,.644,-1.9875,-.199,.871)
// The bottom tank tips towards the fan to clear the rounded apron.
export const rearMount={pivot:.754,tilt:.09,z:1.87*.91+.075}
const reach=.565-rearMount.pivot
const rear=core(.044,rearMount.pivot+reach*Math.cos(rearMount.tilt),
  rearMount.z+reach*Math.sin(rearMount.tilt),.199,.818)
export function coolingPack(spec){
  if(spec.rearEngine)return rear
  if(spec.pickup)return utility
  return spec.loads?.key==='sport'?coupe:saloon
}
