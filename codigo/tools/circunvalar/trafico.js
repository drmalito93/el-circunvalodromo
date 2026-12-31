// Un cuadro del tráfico en cualquier punto de la avenida, sin jugar.
// /tools/circunvalar/trafico.html?via=norte-sur&s=6600&t=20&clima=avenueNight&nivel=high&calidad=low&vista=2
// t son los segundos que corre el tráfico antes de la foto; u, la velocidad del carro en m/s.
import {RallyRenderer} from '../../src/render.js'
import {Vehicle,stepSize} from '../../src/physics.js'
import {cars,firstCar} from '../../src/cars/index.js'
import {stages} from '../../src/stages.js'
import {chooseWeather} from '../../src/climate.js'
import {Traffic} from '../../src/traffic.js'
import {alongside,oncoming} from '../../src/roads.js'
import {driverInput} from '../pilot.js'

const q=new URLSearchParams(location.search),get=(k,v)=>q.get(k)??v
const track=stages.find(t=>t.id===get('via','norte-sur')),car=cars.find(c=>c.id===get('carro'))||firstCar
chooseWeather(q.get('clima'))
const view=new RallyRenderer(document.getElementById('view'))
view.resize(get('calidad','low'))
await view.setCar(car)
await view.setTraffic(true)
await view.race(track)
window.shoot=(s,seconds,mode)=>{
  const v=new Vehicle(track,car.dynamics,view.climate,view.world.course,car.livery)
  v.recover(s)
  v.traffic=new Traffic(alongside(track),oncoming(stages,track),{density:get('nivel','normal'),seed:+get('semilla',7),bikes:get('motos','1')==='1',tow:get('grua','1')==='1'})
  v.offset=v.traffic.lane(0,s,0)
  v.traffic.populate(v)
  for(let i=0;i<seconds/stepSize;i++)v.advance(driverInput(v,+get('u',12)))
  // ?desfile=0 o 1: un carro de cada modelo, de espaldas o de frente.
  if(q.has('desfile'))v.traffic.cars.forEach((c,i)=>{
    const flow=+get('desfile'),n=i%v.traffic.cars.length,here=n<17&&n>=+get('desde',0)
    if(c.active=here)Object.assign(c,{flow,model:n,s:v.traffic.focus[flow]+(flow?-1:1)*(+get('lejos',7)+3.6*(n-get('desde',0))),offset:v.traffic.across[flow]+(n%2?3.1:-3.1)*(flow?-1:1),yaw:0,paint:[0xf2b705,0x8e1d1f,0x24406b,0x9ba0a4,0xe9e9e6,0x55595d,0x6d7a5a,0xe9e9e6,0xffffff,0x1b1d20,0x8e1d1f,0x24406b,0xe9e9e6,0xffffff,0xffffff,0xffffff,0xffffff][n],spin:0,lean:0,split:false,aside:0,brake:n%2,signal:0,hurt:0,pull:0})
  })
  view.frame=0;view.chaseHeading=null
  view.draw(v,mode,.016,0);view.draw(v,mode,.016,0)
  const info=view.r.info.render
  return {s:v.s,offset:v.offset,autos:v.traffic.cars.filter(c=>c.active&&Math.abs(c.s-v.traffic.focus[c.flow])<90).map(c=>[c.flow,+(c.s-v.traffic.focus[c.flow]).toFixed(0),c.model]),dibujos:info.calls,triangulos:info.triangles}
}
window.listo=shoot(+get('s',300),+get('t',10),+get('vista',2))
document.title='listo'
