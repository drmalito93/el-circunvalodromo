// Rear glass occupies a few hundred pixels. The stage and both mirrors
// share the exact same instance buffers, positions, paint and wind. Only
// the number of triangles describing each leaf changes for this pass.
export class MirrorDetail{
  constructor(){
    this.items=[]
    this.drawn=[]
    this.shapes=new Set()
  }
  register(mesh,proxy){
    if(proxy)this.shapes.add(proxy)
    this.items.push({mesh,main:mesh.geometry,proxy})
  }
  enter(){
    for(const entry of this.items){
      const {mesh,proxy}=entry
      if(!mesh.visible)continue
      this.drawn.push(entry)
      if(proxy)mesh.geometry=proxy
      else mesh.visible=false
    }
  }
  leave(){
    for(const {mesh,main} of this.drawn){
      mesh.geometry=main
      mesh.visible=true
    }
    this.drawn.length=0
  }
  dispose(){
    for(const shape of this.shapes)shape.dispose()
    this.shapes.clear()
    this.items.length=0
    this.drawn.length=0
  }
}
