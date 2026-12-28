import * as T from 'three'
import {clamp} from '../dacia1300/extSurface.js'
import {pressParts} from '../dacia1300/deformation.js'
import {fitCrew} from '../dacia1300/crew.js'
import {ornaments} from '../bogota/adornos.js'
import {needle,loadModel,trinkets} from './model.js'
import {lampBar} from './lampBar.js'

const rideHeight=.442
const silhouetteTones={pintura:.88,cromo:.91,vidrio:.21,faros:1,cocuyos:.75,direccionales:.54,
  stop:-1,direccionales_traseras:.54,plastico_9_9_9:.08,plastico_60_60_60:.65}

export async function createExterior(entry){
  const {groups,m,pivots}=await loadModel(entry)
  const root=new T.Group(),suspension=new T.Group(),shell=new T.Group()
  root.name=entry.model
  suspension.name='Sprung chassis'
  const {carroceria,vidrios,interior,volante,aguja,palanca,limpiabrisas,llanta}=groups
  shell.add(carroceria,vidrios,interior,volante,aguja,palanca,limpiabrisas)
  const sway=ornaments(shell,trinkets,true)
  const spots=entry.lampBar?lampBar():null
  if(spots)shell.add(spots.group)
  const {min,max}=new T.Box3().setFromObject(shell)
  root.userData.shutterBounds=new T.Vector4(Math.max(-min.x,max.x)+.071,max.y+.14,min.z-.084,max.z+.084)
  // The crew was measured in the wider Dacia. Bring both seats inboard and
  // the shoulders down, so the gloves close on this car's wheel.
  const seats=new T.Group()
  seats.name='Seating position'
  seats.position.set(.002,-.058,-.075)
  seats.scale.x=.83
  shell.add(seats)
  const crew=fitCrew(seats)
  seats.getObjectByName('Column axis').visible=false
  shell.position.y=-rideHeight
  suspension.position.y=rideHeight
  suspension.add(shell)
  root.add(suspension)

  const [halfTrack,radius,halfBase]=pivots.llanta
  const wheels=[]
  for(const s of [-1,1])for(const end of [-1,1]){
    const hub=new T.Group(),rolling=llanta.clone()
    hub.name=(end===-1?'Front':'Rear')+(s<0?' left':' right')
    hub.position.set(halfTrack*s,radius,halfBase*end)
    hub.add(rolling)
    root.add(hub)
    wheels.push({hub,rolling,s,end})
  }
  const dents=pressParts([...carroceria.children,...vidrios.children,...(spots?.group.children||[])])
  let lit=0,wet=0
  function setFinish(probe,wetness=0,soil=0,lamps=0){
    lit=Number(lamps)||0
    spots?.shine(Math.min(1,lit),probe)
    if(wet===wetness)return
    wet=wetness
    m.pintura.roughness=.28-.1*wetness
    m.pintura.clearcoatRoughness=.12-.07*wetness
    m.plastico_9_9_9.roughness=.65-.25*wetness
  }
  function update(view={}){
    const {steer=0,steeringAngle=steer*17.5,spin=0,brake=0,roll=0,pitch=0,heave=0,speed=0,wheelDrop,wheelSpin,wheelSteer}=view
    const c=view.condition
    dents(c)
    crew(view)
    sway(view)
    volante.rotation.z=-steeringAngle
    aguja.rotation.z=needle(speed,entry.topMark)
    suspension.rotation.set(pitch,0,-roll)
    suspension.position.y=rideHeight+heave
    for(const [i,{hub,rolling,s,end}] of wheels.entries()){
      const damage=c?.corners[i],arm=damage?.arm||0,tyre=view.tyres?.[i]
      const phase=wheelSpin?.[i]??spin
      hub.position.set(s*(halfTrack-.027*arm-.038*arm**3),radius+(wheelDrop?.[i]||0)-.03*(tyre?.flat||0),
        halfBase*end+(damage?.setback||0))
      hub.rotation.y=(s<0?Math.PI:0)-(wheelSteer?.[i]??(end===-1?steer:0))
      hub.rotation.z=s*(tyre?.camber||tyre?.bent||damage?.bend||0)+.046*(damage?.rim||0)*Math.sin(phase)
      rolling.rotation.x=-s*phase
    }
    m.stop.emissiveIntensity=.05+.35*Math.min(1,lit)+clamp(brake*2.7)*3.4
    m.faros.emissiveIntensity=.12+1.5*Math.min(1,lit)
  }
  update()
  function silhouette(){
    const panels=[...carroceria.children,...vidrios.children].filter(o=>o.material.name.slice(10) in silhouetteTones)
      .map(o=>({geometry:o.geometry,tone:silhouetteTones[o.material.name.slice(10)]}))
    return {panels,ride:rideHeight}
  }
  const mirrors={
    frame:shell,centre:{point:[.01,1.36,-.2],down:.07,fov:12.5},
    door:{point:[-.675,1.02,-.33],aspect:.128/.073,pixels:[224,128],fov:18.5,out:.198,down:.12},
    update(){}
  }
  return {root,update,setFinish,silhouette,mirrors,prepareRear(){},prepareStage(){}}
}
