import * as T from 'three'

// Exercise the same exposure and camera movement as the rolling shots.
// Count actual mirror submissions and compare the published UV transform
// with points viewed through the unjittered main camera in screen pixels.
export function checkWater(renderer,drive){
  const {world,r,cam}=renderer
  const wet=world.shallows
  if(!wet)return 'No rain on this stage'
  const {roadMatrix,reflectionStrength}=wet.uniforms
  const {render,renderBufferDirect}=r
  const batches=new Map()
  if(new URLSearchParams(location.search).has('batches')){
    r.renderBufferDirect=function(camera,scene,geometry,material,object,group){
      if(camera===wet.eye){
        const key=object.name||object.parent.name||material.name||material.type
        const a=batches.get(key)||{calls:0,count:0}
        a.calls++
        a.count+=(group?.count??geometry.index?.count??geometry.attributes.position.count)/3*
          (object.isInstancedMesh?object.count:1)
        batches.set(key,a)
      }
      return renderBufferDirect.call(this,camera,scene,geometry,material,object,group)
    }
  }
  let frames=0,images=0,invalid=0,stale=0,error=0,calls=0,triangles=0
  let previous=null
  r.render=function(scene,camera){
    if(camera!==wet.eye)return render.call(this,scene,camera)
    const stats=r.info.render
    calls-=stats.calls;triangles-=stats.triangles
    render.call(this,scene,camera)
    calls+=stats.calls;triangles+=stats.triangles
    images++
  }
  try{
    drive(()=>{
      frames++
      const matrix=roadMatrix.value
      if(!reflectionStrength.value){invalid++;return}
      if(matrix.equals(previous??new T.Matrix4()))stale++
      previous=matrix.clone()
      for(const depth of [4,8,12,16,24])for(const x of [-.65,.65]){
        const ground=new T.Vector3(x,-.9,-depth).applyMatrix4(cam.matrixWorld)
        wet.plane.projectPoint(ground,ground)
        const p=ground.clone().project(cam)
        const uv=ground.applyMatrix4(matrix)
        const dx=(uv.x-.5+.43*p.x)*r.domElement.width/.86
        const dy=(uv.y-.5-.43*p.y)*r.domElement.height/.86
        error=Math.max(error,Math.hypot(dx,dy))
      }
    })
  }finally{r.render=render;r.renderBufferDirect=renderBufferDirect}
  const size=wet.target?wet.target.width+'×'+wet.target.height:'off'
  const mean=v=>Math.round(v/Math.max(1,images))
  if(batches.size)return [...batches].sort((a,b)=>b[1].count-a[1].count).slice(0,14)
    .map(([name,b])=>name+' '+mean(b.calls)+'/'+mean(b.count/1000)+'k').join(' • ')
  return `Water ${size} • ${images}/${frames} captures • ${invalid} invalid • ${stale} stale • ${error.toFixed(5)} px max plane error • ${mean(calls)} calls • ${mean(triangles/1000)}k tris`
}
