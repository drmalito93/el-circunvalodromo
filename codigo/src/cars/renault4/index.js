import {weigh} from '../../mass.js'
import {trailingArms} from '../../runningGear.js'
import {lampBarLights} from './lampBarLights.js'

// Colombian TSE Líder. Torque, gearing, mass, tyres and spring rates come from
// Dr Malito's Assetto Corsa build of the car. Damping, bars and the finer load
// terms are estimates on the same scale as the Dacia's.
const name='Renault 4 Líder'
const lamp=(x,y,z)=>[[-x,y,z],[x,y,z]]
const headlights=lamp(.425,.625,-1.66)
const finishes=[
  {id:'azul-aviacion',name:'Azul aviación',colour:'#6b8496'},
  {id:'blanco-perla',name:'Blanco perla',colour:'#e8e6dc'},
  {id:'rojo-lider',name:'Rojo',colour:'#be1a20',lampBar:true,headlights:[...headlights,...lampBarLights]}
]
const dress=(list,own)=>list.map(e=>({number:'4',accent:'#20262b',family:'renault4',roadTrim:true,headlights,...e,...own}))
const liveries=dress(finishes,{model:name,registration:'BBF 025',topMark:180})
liveries[1].registration='CHF 455'
// Only the blue Líder is one of the Especiales Almanejo, not the blue Master.
liveries[0].almanejo=true

export const lider={
  id:'renault-4-lider',name,trim:'Líder',number:'4',era:'1991',engine:'1,289 cc',power:'62 hp',layout:'FWD',
  gears:'4-speed',weight:Math.round(weigh('renault4').mass)+' kg',liveries,livery:liveries[0],headlights,
  // One sealed body in the source model, with no engine or opening bonnet.
  sealed:true,
  rearLights:{stop:[.57,.75,1.735],tail:[.57,.63,1.755],reverse:[.57,.63,1.755]},
  dynamics:{
    ...weigh('renault4'),suspension:trailingArms,track:1.23,wheelRadius:.281,tyreWidth:.165,
    halfWidth:.735,halfLength:1.83,ratios:[3.83,2.23,1.46,1.03],finalDrive:3.1,reverse:3.54,efficiency:.87,
    idle:850,redline:6000,launchRise:2200,
    torque:[[0,30],[500,50],[1000,65],[1500,75],[2000,84],[2500,90],[3000,94],[3500,93],[4000,91],[4500,88],
      [5000,84.5],[5500,80.3],[6000,72],[6300,64]],
    flywheelInertia:.1,wheelInertia:.8,gearEfficiency:[.89,.88,.87,.86],
    drag:.47,maxSteer:.539,steeringRatio:17.5,brake:8.4,frontStiffness:44500,rearStiffness:38500,
    asphalt:.905,gravel:.66
  },
  sound:{cylinders:4,exhaustHz:395,warmth:1.04},
  hood:{eye:[0,1.17,-.6],tilt:.083},chase:{height:1.86,distance:6.5},
  exterior:(entry=liveries[0])=>import('./exterior.js').then(m=>m.createExterior(entry)),
  cockpit:(entry=liveries[0])=>import('./cockpit.js').then(m=>m.createCockpit(entry))
}

// GTL Master of 1987: the same body with the 1,022 cc engine. Its curve,
// mass and rev limit come from the same build, at 38 hp SAE.
const masterName='Renault 4 Master'
const masterFinishes=dress([finishes[1],finishes[0],finishes[2]].map(e=>({...e,id:'master-'+e.id})),
  {model:masterName,registration:'CGZ 335',master:true,topMark:160})
export const master={
  ...lider,id:'renault-4-master',name:masterName,trim:'Master',era:'1987',engine:'1,022 cc',power:'38 hp',
  weight:Math.round(weigh('renault4Master').mass)+' kg',liveries:masterFinishes,livery:masterFinishes[0],
  dynamics:{
    ...lider.dynamics,...weigh('renault4Master'),idle:850,redline:5500,launchRise:2000,
    torque:[[0,24],[500,38],[1000,50],[1500,56],[2000,62],[2500,66],[3000,65.5],[3500,63.5],[4000,60],[4500,56.5],
      [5000,53],[5250,51.5],[5500,48],[6000,40]],
    flywheelInertia:.088,frontStiffness:41400,rearStiffness:37000
  },
  sound:{cylinders:4,exhaustHz:360,warmth:.98},
  exterior:(entry=masterFinishes[0])=>import('./exterior.js').then(m=>m.createExterior(entry)),
  cockpit:(entry=masterFinishes[0])=>import('./cockpit.js').then(m=>m.createCockpit(entry))
}
