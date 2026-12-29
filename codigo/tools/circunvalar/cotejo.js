// Cuadros del juego con la camara puesta donde estaba la de una foto. ?via=norte-sur&calidad=high&clima=
import {RallyRenderer} from '../../src/render.js'
import {Vehicle} from '../../src/physics.js'
import {firstCar as car} from '../../src/cars/index.js'
import {stages} from '../../src/stages.js'
import {chooseWeather} from '../../src/climate.js'
const q=new URLSearchParams(location.search),track=stages.find(t=>t.id===q.get('via'))
chooseWeather(q.get('clima'))
const view=new RallyRenderer(document.getElementById('view'))
view.resize(q.get('calidad')??'high')
await view.setCar(car);await view.race(track)
window.shoot=p=>{
  const v=new Vehicle(track,car.dynamics,view.climate,view.world.course,car.livery)
  v.recover(p.s>60?p.s-40:p.s+60)
  const camera=view.cam,look=camera.updateMatrixWorld
  camera.updateMatrixWorld=function(...a){
    this.position.set(p.x,p.y,p.z);this.up.set(0,1,0);this.lookAt(p.x+p.fx,p.y,p.z+p.fz)
    if(this.fov!==p.fov){this.fov=p.fov;this.updateProjectionMatrix()}
    return look.apply(this,a)
  }
  view.frame=0;view.chaseHeading=null
  for(let i=0;i<3;i++)view.draw(v,2,.016,0)
  camera.updateMatrixWorld=look
}
document.title='listo'
