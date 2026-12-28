// The directional atlas shifts in steps of at most 5% of its width.
// The outer 6% must be completely clear so no point can jump from lit
// to shaded when the next grid is installed. The baked canopy takes over.
const transition=`
  #include <shadowmap_pars_fragment>
  #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
    #define STAGE_SHADOW
    uniform vec2 shadowCentre;
    float nearShade(vec4 coord){
      vec2 distanceToCentre=abs(coord.xy/coord.w-shadowCentre);
      return 1.-smoothstep(.286,.44,max(distanceToCentre.x,distanceToCentre.y));
    }
    float stageSun(sampler2D atlas,vec2 size,float strength,float bias,float radius,vec4 coord){
      return getShadow(atlas,size,strength*nearShade(coord),bias,radius,coord);
    }
    #define getShadow stageSun
  #endif
`

export function shadeWindow(shader,w){
  if(!w.shadowCentre||w.track?.layby||shader.uniforms.shadowCentre)return
  shader.uniforms.shadowCentre={value:w.shadowCentre}
  shader.fragmentShader=shader.fragmentShader.replace('#include <shadowmap_pars_fragment>',transition)
}
