import {Vector4} from 'three'
import {Instances} from './core.js'
import {detailOf,plantReach} from '../detail.js'

// The CPU admits whole spatial blocks. Each plant must finish receding
// while its block is still present, also on the two shorter presets.
// Use the driving eye even for a mirror pass so tufts keep their shape.
export function setPlantView(w,camera,quality){
  const reach=plantReach[detailOf(quality).plants]
  const p=camera.position
  w.plantView?.set(p.x,p.y,p.z,reach)
  return reach
}

export function plantBatch(w,geometry,mat,range,size,{cast=false,receive=true,taper}={}){
  const compile=mat.onBeforeCompile,key=mat.customProgramCacheKey()
  const view=w.plantView??=new Vector4(0,0,0,1)
  const opacity=mat.transparent||mat.alphaTest>0
  // Keep the root and its shear in the bank. Masked blades thin out at
  // their original height. Solid blades can disappear into the soil.
  const retreat=taper??(opacity?'':`
    transformed.y=transformed.y*stemCover-.19*(1.-stemCover);
  `)
  mat.onBeforeCompile=shader=>{
    compile.call(mat,shader)
    shader.uniforms.plantView={value:view}
    shader.uniforms.plantRange={value:range}
    shader.vertexShader=`
      uniform vec4 plantView;
      uniform float plantRange;
      varying float stemCover;
    `+shader.vertexShader.replace('#include <project_vertex>',`
      vec3 foot=instanceMatrix[3].xyz;
      float stagger=fract(dot(foot.xz,vec2(.7397,.6154)));
      float end=plantView.w*plantRange*(.905+.085*stagger);
      float distanceToPlant=distance(foot,plantView.xyz);
      if(distanceToPlant>=end){
        gl_Position=vec4(0.,0.,2.,1.);
        return;
      }
      stemCover=1.-smoothstep(.59*end,end,distanceToPlant);
      ${retreat}
      #include <project_vertex>
    `)
    if(opacity){
      shader.fragmentShader='varying float stemCover;\n'+shader.fragmentShader
        .replace('#include <alphatest_fragment>',`
          diffuseColor.a*=stemCover;
          #include <alphatest_fragment>
        `)
    }
  }
  mat.customProgramCacheKey=()=>key+'-rooted'+retreat
  mat.userData.rooted=true
  return new Instances(w,geometry,mat,range,size,cast,receive)
}
