
// Foliage as the photographs of the avenue show it. Over 233 of them the
// leaves have .88 as much red as green and .67 as much blue. The scanned
// leaves and their tints gave .65 and .30, an olive far too vivid, and the
// shade under the crowns came out nearly black. Only greens are touched:
// flowers, bark, soil and signs keep their colour.
const muted=`
  float leafLight=dot(outgoingLight,vec3(.2126,.7152,.0722));
  float leafGreen=smoothstep(.02,.3,(outgoingLight.g-outgoingLight.b)/max(.0001,outgoingLight.g))
    *smoothstep(1.22,.98,outgoingLight.r/max(.0001,outgoingLight.g));
  vec3 leafTone=leafLight*mix(LEAF_TONE,smoothstep(.02,.16,leafLight));
  leafTone*=1.+LEAF_LIFT*exp(-leafLight*42.);
  outgoingLight=mix(outgoingLight*(1.+LEAF_LIFT*exp(-leafLight*42.)*leafGreen),leafTone,leafGreen*LEAF_SHARE);
`
/** Call it last in onBeforeCompile, so that nothing after it tints the leaves. Grass keeps more
 * of its green than the crowns, with a smaller share, and needs more light in the shade. */
export function naturalGreens(shader,w,share,lift){
  if(!w.andes||!w.survey)return
  // Along the avenue, 25 more places: leaves a third brighter than they were here, and each tree more of its own hue.
  const city=!w.survey.cover&&!share
  share??=city?'.72':'.7';lift??=city?'.5':'.4'
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',
    muted.replace('LEAF_TONE',city?'vec3(.96,1.03,.66),vec3(.99,1.02,.69)':'vec3(.93,1.045,.6),vec3(.96,1.03,.66)').replace('LEAF_SHARE',share).replaceAll('LEAF_LIFT',lift)+'#include <opaque_fragment>')
}

// The shrubs were as wide at the top as at the bottom, and stood along the
// verge like crates. Gather them into an uneven dome.
const crownTop=1.12
function dome(source){
  const g=source.clone(),p=g.attributes.position
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,x)
    const t=Math.min(1,Math.max(0,y)/crownTop)
    const swell=1+.13*Math.sin(2*a+.7)+.09*Math.sin(5*a+2)
    const k=Math.sqrt(Math.max(.02,1-t**2.3))*swell
    p.setXYZ(i,x*k,y*(1-.16*Math.min(1,Math.hypot(x,z)*1.6)*t),z*k)
  }
  p.needsUpdate=true
  g.computeBoundingSphere()
  return g
}
export const roundShrub=shape=>({...shape,wood:dome(shape.wood),crown:dome(shape.crown)})
