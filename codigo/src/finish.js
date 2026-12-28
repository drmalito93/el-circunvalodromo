// The classified car, with the dirt, suspension and crew it actually
// crossed the line with. Expose one print, then let the GPU idle.
export class FinishPhoto{
  constructor(view,car,tape,toast){
    this.view=view
    this.car=car
    this.toast=toast
    this.camera=view.still()
    view.preroll(tape,tape.tick)
    this.compose()
  }
  compose(){
    const a=this.aspect=this.view.aspect
    const narrow=a<1.01
    const side=this.car.track.id==='apuseni'?1:-1
    const aim=(side===1?.677:.709)+(a<1.35?.014:0)
    Object.assign(this.camera,{height:.79,pan:-.13,radius:7.31,angle:side*147,elevation:4.7,
      frameX:narrow?.5:aim,frameY:narrow?.387:.48,roll:side*.8,
      focal:narrow?Math.min(41,63*a):Math.min(42,19.5*Math.max(1.38,a)),
      shutter:this.view.blur?80:0,aperture:3.2,findAngle:true})
    this.camera.invalidate()
  }
  draw(){
    if(this.view.aspect!==this.aspect)this.compose()
    this.camera.draw(this.view,this.car,this.toast)
  }
  restore(){
    this.camera.dirty=true
    this.draw()
  }
  dispose(){this.camera.dispose()}
}
