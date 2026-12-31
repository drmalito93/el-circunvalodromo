// Cuadros del juego con la camara puesta donde estaba la de una foto. ?via=norte-sur&calidad=high&clima=
// Con &dorso=1, lo que se ve por detras (y en el juego seria transparente) sale en magenta.
import {RallyRenderer} from '../../src/render.js'
import {Vehicle} from '../../src/physics.js'
import {firstCar as car} from '../../src/cars/index.js'
import {stages} from '../../src/stages.js'
import {chooseWeather} from '../../src/climate.js'
import {skyOf} from '../../src/racing/skies.js'
const q=new URLSearchParams(location.search),track=stages.find(t=>t.id===q.get('via'))
// ?clima=midday.mist usa un cielo de los circuitos
const clima=q.get('clima')
chooseWeather(clima?.includes('.')?skyOf(...clima.split('.')):clima)
const view=new RallyRenderer(document.getElementById('view'))
view.resize(q.get('calidad')??'high')
await view.setCar(car);await view.race(track)
const vistos=new Set()
if(q.get('dorso'))view.scene.traverse(o=>{
  for(const m of [o.material].flat())if(m&&m.side===0&&!m.transparent&&!m.isShaderMaterial&&!vistos.has(m)){
    vistos.add(m);m.side=2
    const compila=m.onBeforeCompile,clave=m.customProgramCacheKey?.()
    m.onBeforeCompile=(s,...r)=>{
      compila?.call(m,s,...r)
      // La cara de atras pierde si hay otra pegada a ella.
      s.fragmentShader=s.fragmentShader.replace(/\}\s*$/,'gl_FragDepth=gl_FragCoord.z;if(!gl_FrontFacing){gl_FragColor=vec4(1.,0.,1.,1.);gl_FragDepth+=(1.-gl_FragCoord.z)*.004;}\n}')
    }
    m.customProgramCacheKey=()=>'dorso'+clave;m.needsUpdate=true
  }
})
window.shoot=p=>{
  const v=new Vehicle(track,car.dynamics,view.climate,view.world.course,car.livery)
  v.recover(p.s>60?p.s-(p.atras??40):p.s+60)
  const camera=view.cam,look=camera.updateMatrixWorld
  camera.updateMatrixWorld=function(...a){
    this.position.set(p.x,p.y,p.z);this.up.set(0,1,0);this.lookAt(p.x+p.fx,p.y+(p.fy??0),p.z+p.fz)
    if(this.fov!==p.fov){this.fov=p.fov;this.updateProjectionMatrix()}
    return look.apply(this,a)
  }
  view.frame=0;view.chaseHeading=null
  for(let i=0;i<3;i++)view.draw(v,2,.016,0)
  camera.updateMatrixWorld=look
}
window.datum=track.datum;window.view=view
document.title='listo'
