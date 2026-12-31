// Un cuadro de cualquier etapa, sin jugar.
// /tools/circunvalar/foto.html?via=choachi-1&s=6600&clima=avenueNight&calidad=low&vista=2
// alto y atras (metros) sacan la camara del carro para ver el conjunto; gira la voltea en grados.
// mira sube el punto al que apunta, en metros, y atras negativo pone la camara delante del carro.
import {RallyRenderer} from '../../src/render.js'
import {Vehicle} from '../../src/physics.js'
import {cars,firstCar,inLivery} from '../../src/cars/index.js'
import {hillStages,stages} from '../../src/stages.js'
import {chooseWeather} from '../../src/climate.js'

const q=new URLSearchParams(location.search),get=(k,v)=>q.get(k)??v
const track=[...stages,...hillStages].find(t=>t.id===get('via','choachi-1')),car=inLivery(cars.find(c=>c.id===get('carro'))||firstCar,q.get('pintura'))
chooseWeather(q.get('clima'))
const view=new RallyRenderer(document.getElementById('view'))
view.resize(get('calidad','low'))
await view.setCar(car)
await view.race(track)
window.shoot=(s,mode=2,high=0,back=0,turn=0)=>{
  const v=new Vehicle(track,car.dynamics,view.climate,view.world.course,car.livery)
  v.recover(s)
  const camera=view.cam,look=camera.updateMatrixWorld
  if(high)camera.updateMatrixWorld=function(...a){
    const p=track.sample(s),h=p.heading+turn*Math.PI/180
    this.position.set(p.x-Math.sin(h)*back,p.y+high,p.z+Math.cos(h)*back)
    this.up.set(0,1,0);this.lookAt(p.x,p.y+Number(get('mira',0)),p.z)
    return look.apply(this,a)
  }
  view.frame=0;view.chaseHeading=null
  view.draw(v,mode,.016,0);view.draw(v,mode,.016,0)
  camera.updateMatrixWorld=look
  const {calls,triangles}=view.r.info.render
  return {s,calls,triangles,memory:view.r.info.memory}
}
// Desde un punto al lado de la via hacia otro: metro, metros a la derecha y altura sobre el terreno.
window.desde=(s,lado,alto,s2,lado2,alto2=0)=>{
  const v=new Vehicle(track,car.dynamics,view.climate,view.world.course,car.livery),ground=view.world.ground
  v.recover(s)
  const camera=view.cam,look=camera.updateMatrixWorld,at=(s,d,h)=>{
    const p=track.sample(s),x=p.x+Math.cos(p.heading)*d,z=p.z+Math.sin(p.heading)*d
    return [x,ground(x,z)+h,z]
  }
  camera.updateMatrixWorld=function(...a){
    this.position.set(...at(s,lado,alto));this.up.set(0,1,0);this.lookAt(...at(s2,lado2,alto2))
    return look.apply(this,a)
  }
  view.frame=0;view.chaseHeading=null
  view.draw(v,2,.016,0);view.draw(v,2,.016,0)
  camera.updateMatrixWorld=look
  const {calls,triangles}=view.r.info.render
  return {s,calls,triangles}
}
// Hacia el horizonte: metro, altura sobre la via, rumbo (0 norte, 90 oriente, 270 occidente) e inclinacion, en grados.
window.horizonte=(s,alto=2,rumbo=270,baja=4,fov=0,lado=0)=>{
  const v=new Vehicle(track,car.dynamics,view.climate,view.world.course,car.livery)
  v.recover(s)
  const camera=view.cam,look=camera.updateMatrixWorld,r=rumbo*Math.PI/180
  camera.updateMatrixWorld=function(...a){
    const p=track.sample(s)
    this.position.set(p.x+Math.cos(p.heading)*lado,p.y+alto,p.z+Math.sin(p.heading)*lado);this.up.set(0,1,0)
    this.lookAt(this.position.x-Math.sin(r),this.position.y-Math.tan(baja*Math.PI/180),this.position.z+Math.cos(r))
    if(fov){this.fov=fov;this.updateProjectionMatrix()}
    return look.apply(this,a)
  }
  view.frame=0;view.chaseHeading=null
  view.r.info.autoReset=false
  view.draw(v,2,.016,0);view.r.info.reset();view.draw(v,2,.016,0)
  camera.updateMatrixWorld=look
  const {calls,triangles}=view.r.info.render
  view.r.info.autoReset=true
  return {s,calls,triangles}
}
window.listo=shoot(+get('s',300),+get('vista',2),+get('alto',0),+get('atras',0),+get('gira',0))
document.title='listo'
