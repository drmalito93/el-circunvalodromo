import * as T from 'three'

// A broad broken face, two uneven bevels and a narrower reverse face.
// Points go clockwise when viewed from above (+Y). Normal discontinuities
// along the bevels catch the sky for just a few frames as a flake tumbles.
function chip(glass){
  const edge=glass?
    [[-.93,.23],[-.75,-.72],[.29,-.86],[.97,-.15],[.77,.013],[.63,.69],[-.39,.94]]:
    [[-.92,.25],[-.64,-.67],[.13,-.94],[.78,-.57],[.99,.23],[.48,.78],[-.54,.67]]
  const rim=(scale,lift,dx,dz)=>edge.map(([x,z],i)=>
    [x*scale+dx,lift+.13*Math.sin(i*3.47)+x*.086+z*.072,z*scale+dz])
  const top=rim(glass?.91:.672,.83,.051,.035)
  const belt=rim(1,.17,0,0)
  const base=rim(glass?.923:.797,-.81,-.043,.014)
  const points=[]
  const tri=(a,b,c)=>points.push(...a,...b,...c)
  for(let i=0;i<edge.length;i++){
    const j=(i+1)%edge.length
    tri([0,1.02,0],top[j],top[i])
    tri([0,-.94,0],base[i],base[j])
    for(const [a,b] of [[top,belt],[belt,base]]){
      tri(a[i],a[j],b[i])
      tri(b[i],a[j],b[j])
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(points,3))
  geo.computeVertexNormals()
  return geo
}

// Taper the image of hot swarf along its path, with a white head and
// dim red tail. Vertex colours above 1 leave headroom for bloom.
function streak(){
  const geo=new T.OctahedronGeometry(1),pos=geo.attributes.position
  const colours=[]
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i)
    pos.setX(i,x>.9?.18:x<-.9?-1:0)
    colours.push(...(x>.9?[10,6.12,2.4]:x<-.9?[.38,.014,.002]:[5.46,1.48,.12]))
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(colours,3))
  return geo
}

// Small fragments come into focus outside the lens. Projecting a sharp
// stone across the near plane would cover the entire view for a frame.
// Evaluate in camera space so the bonnet and trackside views each use
// their own focus without changing the ballistic path in the replay.
function focus(shader){
  shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    vec4 chipCentre=modelViewMatrix*instanceMatrix[3];
    float distanceToLens=-chipCentre.z;
    transformed*=smoothstep(.095,.92,distanceToLens);
  `)
}
export function fragments(scene,kind,n){
  const spark=kind==='spark',glass=kind==='glass'
  const material=spark?new T.MeshBasicMaterial({vertexColors:true,
    transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}):
    glass?new T.MeshStandardMaterial({roughness:.146,metalness:.39,envMapIntensity:1.75,
      transparent:true,opacity:.718,depthWrite:false,flatShading:true}):
    new T.MeshStandardMaterial({roughness:.72,metalness:.075,flatShading:true})
  material.onBeforeCompile=focus
  material.customProgramCacheKey=()=> 'chip-focus-1'
  const part=new T.InstancedMesh(spark?streak():chip(glass),material,n)
  part.name=spark?'Hot metal flakes':glass?'Lens splinters':'Road debris'
  part.frustumCulled=false
  part.visible=false
  part.receiveShadow=!spark
  if(!spark){
    part.setColorAt(0,new T.Color())
    part.instanceColor.setUsage(T.DynamicDrawUsage)
  }
  if(glass||spark)part.renderOrder=spark?5:3
  part.instanceMatrix.setUsage(T.DynamicDrawUsage)
  scene.add(part)
  return part
}
