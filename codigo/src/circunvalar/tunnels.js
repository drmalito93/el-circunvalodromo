// The two underpasses of the avenue, by their portals: x, z, and the height of
// the vault. In the photographs all that can be seen inside is the way out.
// Measured with a ray upwards from the axis of both carriageways.
const tunnels=[[-1919.9,4558.6,-1931.9,4512.1,2625.3],[-1934.5,4576.4,-1938,4638.1,2627.5]]
const dim=.15

/** Shade for the lights of a fragment at `inWood`. The car's own lamps are added elsewhere and stay. */
export function shadeTunnels(w){
  if(!w.survey||w.survey.cover||w.survey.datum===undefined)return ''
  const n=v=>v.toFixed(2)
  return tunnels.map(([x,z,u,v,top])=>{
    const length=Math.hypot(u-x,v-z),a=(u-x)/length,b=(v-z)/length
    return `{
    vec2 into=inWood.xz-vec2(${n(x)},${n(z)});
    float along=dot(into,vec2(${a.toFixed(5)},${b.toFixed(5)})),across=abs(dot(into,vec2(${(-b).toFixed(5)},${a.toFixed(5)})));
    if(along>-1.&&along<${n(length+1)}&&across<9.&&inWood.y<${n(top-w.survey.datum)}){
      float deep=min(along,${n(length)}-along);
      float left=mix(1.,${dim},smoothstep(-1.,13.,deep));
      reflectedLight.indirectDiffuse*=left;reflectedLight.indirectSpecular*=left;
      reflectedLight.directDiffuse*=left;reflectedLight.directSpecular*=left;
    }}`}).join('\n')
}
