import * as T from 'three'
import {sunVector} from '../climate.js'
import {weatherField} from './highlands.js'
import {reflectionLayer} from './probe.js'

// The water plane intersects the same elevations the driver sees. The
// distant glints use angular footprint filtering so they do not crawl on
// the horizon. Keep its wave phase in simulation time for stills and replay.
export function makeLagoon(w){
  const mat=new T.ShaderMaterial({
    fog:true,
    uniforms:{
      ...T.UniformsUtils.clone(T.UniformsLib.fog),
      ripples:{value:weatherField(w)},windTime:w.lampUniforms?.rainClock||{value:0},
      sunRay:{value:new T.Vector3(...sunVector(w.track)).normalize()}
    },
    vertexShader:`
      varying vec3 shorePosition;
      #include <fog_pars_vertex>
      void main(){
        shorePosition=position;
        vec4 mvPosition=viewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,
    fragmentShader:`
      varying vec3 shorePosition;
      uniform sampler2D ripples;
      uniform float windTime;
      uniform vec3 sunRay;
      #include <fog_pars_fragment>
      void main(){
        vec3 eye=cameraPosition-shorePosition;
        float range=length(eye);
        vec3 view=normalize(eye);
        vec2 st=mat2(.91,.42,-.42,.91)*shorePosition.xz;
        vec2 current=windTime*vec2(.65,.12);
        float wind=texture2D(ripples,(st*vec2(.017,.041)+current*.017)/256.).r;
        vec2 sv=st*vec2(.43,1.56)+current*vec2(.71,.74);
        float chop=texture2D(ripples,sv/256.).r-.5;
        float cross=texture2D(ripples,(sv.yx*vec2(.86,2.4)-current*.54)/256.).r-.5;
        vec3 n=normalize(vec3(cross*.103,1.,chop*.176));
        vec3 reflected=reflect(-view,n);
        float shine=pow(max(0.,dot(reflected,sunRay)),34.);
        float fresnel=pow(1.-clamp(dot(view,n),0.,1.),4.);
        vec3 surface=mix(vec3(.051,.143,.169),vec3(.113,.25,.307),wind);
        surface*=.89+.44*chop+.39*cross;
        surface+=vec3(.151,.244,.301)*fresnel;
        surface+=vec3(1.,.845,.59)*shine*(.82+chop);
        gl_FragColor=vec4(surface,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`
  })
  const g=new T.PlaneGeometry(8600,8700).rotateX(-Math.PI/2).translate(0,w.waterLevel,-1675)
  g.computeBoundingSphere()
  const lake=new T.Mesh(g,mat)
  lake.layers.enable(reflectionLayer)
  lake.name='Laguna Razim'
  w.put(lake,4700,true)
}
