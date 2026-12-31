import * as T from 'three'
import {clamp} from '../dacia1300/extSurface.js'
import {canvasMap} from '../dacia1300/cabParts.js'
import {pressParts} from '../dacia1300/deformation.js'
import {fitCrew} from '../dacia1300/crew.js'
import {ornaments} from './adornos.js'
import {badges} from './badges.js'
import {dangle} from './dice.js'
import {loadModel,plates} from './model.js'
import {PopUps} from './popups.js'
import {roofRack} from './roofRack.js'

const tones={pintura:.88,techo:.9,cromo:.91,vidrio:.21,lente:1,faro:1,direccional:.54,stop:-1,negro:.08,espejo:.8}

// For cars marked with `signals`, whose turn signals are separate from the
// headlamp but share its clear lens, as the reversing lamp does at the back.
// Only the headlamp lights up with the switch. The lens is mapped from straight
// ahead, nose on the left half and tail on the right, with the amber pieces
// behind it blacked out.
const reach=1.1
const across=(x,z)=>(x/reach/2+.5)/2+(z>0?.5:0)
function shadeSignals(lenses,signals){
  if(typeof document==='undefined'||!lenses.length)return
  const map=canvasMap(2048,1024,(c,w,h)=>{
    c.fillStyle='#fff';c.fillRect(0,0,w/2,h)
    c.fillStyle='#000';c.fillRect(w/2,0,w/2,h)
    c.strokeStyle='#000';c.lineWidth=5;c.lineJoin='round'
    for(const {geometry:{index,attributes:{position:p}}} of signals){
      for(let i=0;i<index.count;i+=3){
        const v=[0,1,2].map(k=>index.getX(i+k))
        if(v.some(k=>p.getZ(k)>-1.2))continue
        c.beginPath()
        for(const k of v)c.lineTo(across(p.getX(k),-1)*w,h-p.getY(k)/reach*h)
        c.closePath();c.fill();c.stroke()
      }
    }
  })
  // Where it stays dark the lens is also thinner, so the amber shows through.
  const veil=canvasMap(2048,1024,(c,w,h)=>{
    c.fillStyle='#4c4c4c';c.fillRect(0,0,w,h)
    c.globalCompositeOperation='lighten';c.drawImage(map.image,0,0)
  })
  veil.colorSpace=T.NoColorSpace
  for(const {geometry:g,material:m} of lenses){
    const p=g.attributes.position,uv=new Float32Array(p.count*2)
    for(let i=0;i<p.count;i++)uv.set([across(p.getX(i),p.getZ(i)),p.getY(i)/reach],i*2)
    g.setAttribute('uv',new T.BufferAttribute(uv,2))
    m.emissiveMap=map
    m.alphaMap=veil
  }
}

export async function createExterior(entry){
  const {groups,of,spec,pivots}=await loadModel(entry)
  const root=new T.Group(),suspension=new T.Group(),shell=new T.Group()
  root.name=entry.model
  suspension.name='Sprung chassis'
  const {carroceria,vidrios,interior,limpiabrisas,volante,llanta,tapas,faros,dados}=groups
  shell.add(carroceria,vidrios,interior,limpiabrisas,volante,tapas,faros,plates(entry,spec.places),badges(spec.badges))
  if(dados)shell.add(dados)
  const equipment=await spec.equip?.(shell,entry)
  const swing=dangle(dados),sway=spec.trinkets&&ornaments(shell,spec.trinkets,true)
  const instruments=spec.instruments?.(shell)
  const carrier=entry.rack?roofRack(shell,root,spec.rack):null
  const {min,max}=new T.Box3().setFromObject(shell)
  root.userData.shutterBounds=new T.Vector4(Math.max(-min.x,max.x)+.071,max.y+.14,min.z-.084,max.z+.084)
  // The crew was measured in the Dacia, whose wheel sits at -0.34, 0.95, -0.4.
  const seats=new T.Group()
  seats.name='Seating position'
  const [x,y,z]=spec.wheel.at,wide=clamp((.735+x+.34)/.8)*.2+.8
  seats.scale.x=Math.min(1,-x/.34*wide)
  seats.position.set(0,y-.954-.058+(spec.crew?.[0]||0),z+.283-.075+(spec.crew?.[1]||0))
  shell.add(seats)
  const crew=fitCrew(seats)
  seats.getObjectByName('Column axis').visible=false
  const ride=spec.ride
  shell.position.y=-ride
  suspension.position.y=ride
  suspension.add(shell)
  root.add(suspension)

  const [halfTrack,radius,halfBase]=pivots.llanta
  const wheels=[]
  for(const s of [-1,1])for(const end of [-1,1]){
    const hub=new T.Group(),rolling=llanta.clone()
    hub.name=(end===-1?'Front':'Rear')+(s<0?' left':' right')
    hub.position.set(halfTrack*s,radius,halfBase*end)
    if(end===1)spec.twin?.(rolling,llanta)
    hub.add(rolling)
    root.add(hub)
    wheels.push({hub,rolling,s,end})
  }
  const dents=pressParts([...carroceria.children,...vidrios.children])
  const paint=of('pintura'),black=of('negro'),stops=of('stop')
  // With retractable lamps, the fixed lenses only cover the tail lamps and
  // the turn signals, so they stay clear.
  const lens=part=>part.material.name==='Car lente'
  if(spec.popups)for(const part of faros.children.filter(lens))part.material=part.material.clone()
  // Clear covers with the lamps modelled behind them stay clear too.
  const lenses=spec.bareLens?[]:spec.popups?faros.children.filter(lens).map(part=>part.material):of('lente')
  const lamps=of('faro')
  // From the street a dark film hides the cabin. From the seats it only shades.
  const films=of('polarizado')
  for(const m of films)m.color.set(0x22262a)
  // Tinted from door to door, as many owners have it done, and lighter from inside.
  const panes=spec.tint?of('vidrio'):[]
  for(const m of panes)m.color.set(0x15191c)
  const seeThrough=inside=>{
    for(const m of films)m.opacity=inside?spec.film?.cabin??.4:spec.film?.street??.9
    for(const m of panes)m.opacity=inside?.24:spec.tint
  }
  seeThrough(false)
  if(spec.signals)shadeSignals(vidrios.children.filter(lens),carroceria.children.filter(o=>o.material.name==='Car direccional'))
  for(const m of [...lenses,...lamps]){
    m.emissive.set(0xfff0d2)
    m.emissiveIntensity=0
  }
  const popups=spec.popups&&new PopUps(spec.popups,tapas,faros)
  const ratio=entry.steeringRatio
  let lit=0,wet=0
  function setFinish(probe,wetness=0,soil=0,lamps=0){
    lit=Number(lamps)||0
    if(wet===wetness)return
    wet=wetness
    for(const m of paint){
      m.roughness=.28-.1*wetness
      m.clearcoatRoughness=.12-.07*wetness
    }
    for(const m of black)m.roughness=.62-.25*wetness
  }
  function update(view={}){
    const {steer=0,steeringAngle=steer*ratio,spin=0,brake=0,roll=0,pitch=0,heave=0,wheelDrop,wheelSpin,wheelSteer}=view
    const c=view.condition
    popups?.follow(view.lights??lit>0,view.rainClock)
    dents(c)
    crew(view)
    volante.rotation.z=-steeringAngle
    swing(view)
    sway?.(view)
    instruments?.(view)
    carrier?.(shell,view.carrier)
    equipment?.(view,lit)
    suspension.rotation.set(pitch,0,-roll)
    suspension.position.y=ride+heave
    for(const [i,{hub,rolling,s,end}] of wheels.entries()){
      const damage=c?.corners[i],arm=damage?.arm||0,tyre=view.tyres?.[i]
      const phase=wheelSpin?.[i]??spin
      hub.position.set(s*(halfTrack-.027*arm-.038*arm**3),radius+(wheelDrop?.[i]||0)-.03*(tyre?.flat||0),
        halfBase*end+(damage?.setback||0))
      hub.rotation.y=(s<0?Math.PI:0)-(wheelSteer?.[i]??(end===-1?steer:0))
      hub.rotation.z=s*(tyre?.camber||tyre?.bent||damage?.bend||0)+.046*(damage?.rim||0)*Math.sin(phase)
      rolling.rotation.x=-s*phase
    }
    for(const m of stops)m.emissiveIntensity=.05+.35*Math.min(1,lit)+clamp(brake*2.7)*2.6
    for(const m of lamps)m.emissiveIntensity=1.6*Math.min(1,lit)
    for(const m of lenses){
      m.emissiveIntensity=1.6*Math.min(1,lit)
      m.opacity=.2+.5*Math.min(1,lit)
    }
  }
  update()
  function silhouette(){
    const kind=o=>o.material.name.slice(4)
    const panels=[...carroceria.children,...vidrios.children].filter(o=>kind(o) in tones).map(o=>({geometry:o.geometry,tone:tones[kind(o)]}))
    return {panels,ride}
  }
  const mirrors={
    frame:shell,seeThrough,centre:{point:[.01,spec.screen.high[0]-.05,spec.screen.high[1]+.08],down:.07,fov:12.5},
    door:{point:spec.mirror||[-.86,1.05,-.5],aspect:.128/.073,pixels:[224,128],fov:18.5,out:.198,down:.12},
    update(){}
  }
  return {root,update,setFinish,silhouette,mirrors,prepareRear(){},prepareStage(){},
    // How far the lamps are out, from 0 to 1. Fixed ones always are.
    get lampsOut(){return popups?popups.open:1}}
}
