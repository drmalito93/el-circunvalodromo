import {weigh} from '../../mass.js'
import {plateCity} from '../plateCity.js'
import {penixTurbo} from './turbos.js'
import {hauler,delivery,omnibus,midibus,airbus,tipper,compact,crossover,tallHatch,minivan,pickup4x4,landCruiser,van,bogotaRigid,leoneArms,offroader,roadster,semiTrailing,executive,boulevard,lowered} from '../../runningGear.js'
import {duster as dusterLegs,niva as nivaLegs,troopCarrier,palomo as palomoLegs} from '../../runningGear.js'

// Cars from the streets of Bogotá, in stock trim. Displacement, power and
// gearing follow the makers' figures for the versions sold here or their
// closest relatives. Torque between the peaks, masses with fuel, centres of
// gravity, spring rates and grip are estimates on the same scale as the Dacia.
const pair=(x,y,z)=>[[-x,y,z],[x,y,z]]
const watts=(w,rpm)=>w*30/(Math.PI*rpm)
// A bus or a truck fills the picture and hides the road ahead. The camera that
// follows it steps back and climbs, so that the road shows over the roof. The
// traffic lights and footbridges start about 4.6 m above the road.
const trail=({chase:{height,distance},dynamics})=>dynamics.halfLength>2.7?{height:Math.min(4.25,height*1.11),distance:distance*1.18,aim:1.45}:{height,distance}
function model(key,o){
  const liveries=o.finishes.map(([id,name,colour,extra])=>({id:key+'-'+id,name,colour,accent:'#20262b',number:o.number,model:o.name,
    family:o.shape??key,model3d:o.shape??key,edition:o.edition,registration:o.registration,city:o.city??plateCity(o.era),roadTrim:true,headlights:o.headlights,
    steeringRatio:o.dynamics.steeringRatio,redline:o.dynamics.redline,...extra}))
  const livery=liveries[0],mass=weigh(key)
  return {
    id:o.id,name:o.name,...(o.almanejo&&{almanejo:true}),trim:o.trim,number:o.number,era:o.era,engine:o.engine,power:o.power,layout:o.layout,
    gears:o.dynamics.hybrid?'e-CVT':o.dynamics.ratios.length+'-speed'+(o.dynamics.converter?' automatic':''),weight:Math.round(mass.mass)+' kg',liveries,livery,headlights:o.headlights,
    // One closed body in the source model, with no engine or opening bonnet.
    sealed:true,rearLights:o.rearLights,
    dynamics:{...mass,fullScreen:true,wheelInertia:.8,efficiency:.86,...o.dynamics},
    sound:o.sound,hood:o.hood,chase:trail(o),cabView:o.cabView,
    exterior:(entry=livery)=>import('./exterior.js').then(m=>m.createExterior(entry)),
    cockpit:(entry=livery)=>import('./cockpit.js').then(m=>m.createCockpit(entry))
  }
}
// What rides on the tow truck.
const cargo={model3d:'captiva',family:'captiva',colour:'#a5a9ad',metallic:true,registration:'MCS 240'}
const fiveSpeed=[.9,.89,.88,.87,.86]

// 1.6 eight-valve, five-speed JH3 box.
const logan=model('logan',{
  id:'renault-logan',name:'Renault Logan',trim:'Logan',number:'06',era:'2006',engine:'1,598 cc',power:'85 hp',layout:'FWD',
  registration:'BTV 406',headlights:pair(.6,.71,-1.9),
  rearLights:{stop:[.65,.95,1.98],tail:[.65,.88,2],reverse:[.62,.76,2.02]},
  finishes:[['rojo','Rojo','#a8171d'],['blanco','Blanco','#e9e8e2'],['plata','Plata','#a9adb1'],['azul','Azul','#1f3f78']],
  dynamics:{
    suspension:compact,track:1.459,wheelRadius:.311,tyreWidth:.175,halfWidth:.87,halfLength:2.124,
    ratios:[3.727,2.048,1.393,1.029,.756],finalDrive:4.21,reverse:3.545,
    clutchCapacity:180,idle:800,redline:6000,launchRise:2300,
    torque:[[0,45],[1000,90],[1800,114],[2400,124],[3000,128],[3800,125],[4500,119],[5000,114.5],[5500,watts(85*745.7,5500)],[6000,93],[6400,69]],
    flywheelInertia:.12,gearEfficiency:fiveSpeed,
    drag:.43,maxSteer:.56,steeringRatio:17.6,brake:9.2,frontStiffness:55000,rearStiffness:49500,asphalt:.94,gravel:.665
  },
  sound:{cylinders:4,exhaustHz:440,warmth:1.02},hood:{eye:[0,1.18,-.78],tilt:.083},chase:{height:1.88,distance:6.9}
})
// One-litre four with multi-point injection, the lightest of the modern ones.
const spark=model('spark',{
  id:'chevrolet-spark',name:'Chevrolet Spark',trim:'Spark',number:'10',era:'2004',engine:'995 cc',power:'65 hp',layout:'FWD',
  registration:'DGM 307',headlights:pair(.5,.695,-1.65),
  rearLights:{stop:[.62,.87,1.55],tail:[.6,.82,1.58],reverse:[.5,.78,1.6]},
  finishes:[['blanco','Blanco','#eceae4'],['amarillo','Amarillo','#e6b213'],['rojo','Rojo','#b31a20'],['azul','Azul','#2765ad']],
  dynamics:{
    suspension:{...compact,rollInertia:228,pitchInertia:770},track:1.277,wheelRadius:.273,tyreWidth:.155,halfWidth:.765,halfLength:1.748,
    ratios:[3.416,1.95,1.28,.892,.757],finalDrive:4.44,reverse:3.272,
    idle:850,redline:6200,launchRise:2500,
    torque:[[0,28],[1000,60],[2000,76],[3000,85],[4200,91],[4800,89.5],[5400,watts(65*745.7,5400)],[6000,72],[6500,52]],
    flywheelInertia:.085,wheelInertia:.62,gearEfficiency:fiveSpeed,
    drag:.41,maxSteer:.6,steeringRatio:18,brake:8.8,frontStiffness:42500,rearStiffness:38500,asphalt:.91,gravel:.65
  },
  sound:{cylinders:4,exhaustHz:470,warmth:.93},hood:{eye:[0,1.15,-.72],tilt:.083},chase:{height:1.8,distance:6.3}
})
// 1.4 with eight valves, as on the Aveo Family.
const aveo=model('aveo',{
  id:'chevrolet-aveo',name:'Chevrolet Aveo',trim:'Aveo',number:'16',era:'2006',engine:'1,399 cc',power:'83 hp',layout:'FWD',
  registration:'CTQ 915',headlights:pair(.62,.73,-1.86),
  rearLights:{stop:[.65,.88,1.6],tail:[.64,.8,1.62],reverse:[.64,.77,1.62]},
  finishes:[['azul','Azul','#1f49a0'],['rojo','Rojo','#b0161c'],['negro','Negro','#17181b'],['plata','Plata','#b2b5b8']],
  dynamics:{
    suspension:{...compact,rollInertia:288,pitchInertia:985},track:1.512,wheelRadius:.299,tyreWidth:.185,halfWidth:.855,halfLength:1.94,
    ratios:[3.545,1.952,1.276,.971,.763],finalDrive:4.18,reverse:3.333,
    clutchCapacity:180,idle:800,redline:6100,launchRise:2400,
    torque:[[0,42],[1000,88],[2000,117],[3000,128],[3800,125],[4500,119],[5000,113.5],[5600,watts(83*745.7,5600)],[6100,88],[6500,64]],
    flywheelInertia:.12,gearEfficiency:fiveSpeed,
    drag:.42,maxSteer:.57,steeringRatio:16.8,brake:9.4,frontStiffness:56500,rearStiffness:51000,asphalt:.955,gravel:.67
  },
  sound:{cylinders:4,exhaustHz:520,warmth:1.05},hood:{eye:[0,1.2,-.72],tilt:.083},chase:{height:1.88,distance:6.6}
})
// SL/E four-door saloon with the two-litre Família II engine.
const monza=model('monza',{
  id:'chevrolet-monza',name:'Chevrolet Monza',trim:'Monza',number:'20',era:'1987',engine:'1,998 cc',power:'99 hp',layout:'FWD',
  registration:'AFL 538',headlights:pair(.55,.585,-1.93),
  rearLights:{stop:[.65,.62,2.17],tail:[.6,.56,2.18],reverse:[.5,.53,2.18]},
  finishes:[['plata','Plata','#8c8f94'],['azul','Azul noche','#1d2744'],['vino','Vino tinto','#5f151b'],['marfil','Marfil','#e4dfd1']],
  dynamics:{
    suspension:{...bogotaRigid,rollInertia:290,pitchInertia:1060},track:1.448,wheelRadius:.306,tyreWidth:.185,halfWidth:.84,halfLength:2.183,
    ratios:[3.55,1.95,1.28,.89,.71],finalDrive:3.74,reverse:3.18,
    clutchCapacity:220,idle:850,redline:5900,launchRise:2200,
    torque:[[0,60],[1000,118],[1800,145],[2500,156],[3000,159],[3800,154],[4500,145],[5000,137],[5600,watts(99*735.5,5600)],[6000,102],[6400,70]],
    flywheelInertia:.13,gearEfficiency:fiveSpeed,
    drag:.42,maxSteer:.55,steeringRatio:18.6,brake:9.1,frontStiffness:55500,rearStiffness:48500,asphalt:.935,gravel:.665
  },
  sound:{cylinders:4,exhaustHz:430,warmth:1.14},hood:{eye:[0,1.06,-.62],tilt:.083},chase:{height:1.78,distance:6.95}
})
// 1,300 cc single-cam four and four speeds.
const fiat=model('fiat147',{
  id:'fiat-147',name:'Fiat 147',trim:'147',number:'47',era:'1981',engine:'1,297 cc',power:'61 hp',layout:'FWD',
  registration:'EBG 261',headlights:pair(.48,.64,-1.72),
  rearLights:{stop:[.58,.63,1.77],tail:[.6,.62,1.77],reverse:[.46,.55,1.78]},
  finishes:[['crema','Crema','#cbb47b'],['blanco','Blanco','#e8e4d8'],['rojo','Rojo','#a5231f'],['azul','Azul','#2f5e8c'],['naranja','Naranja','#cf6a1c']],
  dynamics:{
    suspension:{...compact,rollInertia:222,pitchInertia:760},track:1.276,wheelRadius:.284,tyreWidth:.155,halfWidth:.775,halfLength:1.815,
    ratios:[4.091,2.235,1.461,1.033],finalDrive:4.08,reverse:3.714,
    idle:850,redline:6000,launchRise:2300,
    torque:[[0,38],[1000,70],[1800,87],[2500,95],[3000,97],[3800,94.5],[4600,89],[5400,watts(61*745.7,5400)],[6000,68],[6400,48]],
    flywheelInertia:.1,wheelInertia:.7,gearEfficiency:[.89,.88,.87,.86],
    drag:.47,maxSteer:.56,steeringRatio:17,brake:8.6,frontStiffness:43500,rearStiffness:39500,asphalt:.905,gravel:.655
  },
  sound:{cylinders:4,exhaustHz:485,warmth:1.05},hood:{eye:[0,1.12,-.72],tilt:.083},chase:{height:1.8,distance:6.35}
})
// 4.2-litre 2F six, four speeds, leaf springs all round. The front axle joins
// in on slippery ground at low speed, as in the pick-up.
const fj40=model('fj40',{
  id:'toyota-fj40',name:'Toyota Land Cruiser FJ40',trim:'FJ40',number:'40',era:'1978',engine:'4,230 cc',power:'125 hp',layout:'4×4',
  registration:'LIA 746',headlights:pair(.42,.93,-1.54),
  rearLights:{stop:[.66,.67,1.98],tail:[.6,.67,1.98],reverse:[.45,.67,1.98]},
  finishes:[['mostaza','Mostaza','#c98a1b'],['beige','Beige','#c9be9b'],['rojo','Rojo','#8e2a1e'],['azul','Azul','#3f5f78'],['verde','Verde','#5a6b4a']],
  dynamics:{
    suspension:offroader,track:1.329,wheelRadius:.421,tyreWidth:.215,halfWidth:.86,halfLength:1.975,driven:'4x4',
    ratios:[3.555,2.292,1.41,1],finalDrive:4.11,reverse:4.271,
    idle:650,redline:4200,launchRise:1500,
    torque:[[0,170],[800,242],[1400,267],[1800,272],[2400,266],[3000,255],[3600,watts(125*745.7,3600)],[4000,214],[4400,150],[4800,100]],
    flywheelInertia:.24,wheelInertia:2.3,efficiency:.8,gearEfficiency:[.86,.85,.83,.82],clutchCapacity:390,
    shift:{full:3850,part:2950,down:1650,light:1300},
    drag:1.1,maxSteer:.5,steeringRatio:21,brake:8.1,brakeBias:.7,frontStiffness:54500,rearStiffness:63500,asphalt:.86,gravel:.715
  },
  sound:{cylinders:6,exhaustHz:320,warmth:1.3,synth:'toyota2f'},hood:{eye:[0,1.55,-.45],tilt:.1},chase:{height:2.3,distance:7.2}
})
// Built in Envigado by Sofasa. The 1.6 of the TS, with four speeds.
const r18=model('r18',{
  id:'renault-18',name:'Renault 18',trim:'R18',number:'18',era:'1982',engine:'1,647 cc',power:'79 hp',layout:'FWD',
  registration:'AMB 618',headlights:pair(.52,.68,-2.1),
  rearLights:{stop:[.6,.66,2.15],tail:[.42,.74,2.15],reverse:[.53,.74,2.15]},
  finishes:[['blanco','Blanco','#e8e7e0'],['verde','Verde','#1f6152'],['rojo','Rojo','#9d1f1d'],['azul','Azul','#28466f'],['beige','Beige','#c8b48c']],
  dynamics:{
    suspension:{...bogotaRigid,rollInertia:272,pitchInertia:1010},track:1.388,wheelRadius:.287,tyreWidth:.155,halfWidth:.841,halfLength:2.197,
    ratios:[3.82,2.24,1.48,1.04],finalDrive:3.78,reverse:3.08,
    clutchCapacity:175,idle:800,redline:6000,launchRise:2300,
    torque:[[0,52],[1000,92],[1800,112],[2500,120],[3000,123],[3800,119.5],[4600,113],[5000,108],[5500,watts(79*735.5,5500)],[6000,84],[6400,60]],
    flywheelInertia:.12,gearEfficiency:[.9,.89,.88,.87],
    drag:.43,maxSteer:.58,steeringRatio:18.4,brake:8.9,frontStiffness:50500,rearStiffness:45000,asphalt:.92,gravel:.66
  },
  sound:{cylinders:4,exhaustHz:445,warmth:1.12},hood:{eye:[0,1.12,-.7],tilt:.083},chase:{height:1.82,distance:7}
})
// 1.8 flat four. The lever adds the rear axle on slippery ground, at any speed.
const leone=model('leone',{
  id:'subaru-leone',name:'Subaru Leone 1800',trim:'Leone',number:'44',era:'1983',engine:'1,781 cc',power:'80 hp',layout:'4×4',
  registration:'AQE 183',headlights:pair(.52,.68,-2.03),
  rearLights:{stop:[.68,.66,2.07],tail:[.7,.58,2.07],reverse:[.64,.58,2.07]},
  finishes:[['azul-claro','Azul claro metalizado','#adbfd9',{metallic:true}],['plata','Plata','#bcc1c5'],['blanco','Blanco','#e6e6e0'],['rojo','Rojo','#8f1d1f',{rack:true}],['azul','Azul','#2a4a72',{rack:true}],['dorado','Dorado','#a08a5c',{rack:true}]],
  dynamics:{
    suspension:leoneArms,track:1.344,wheelRadius:.288,tyreWidth:.175,halfWidth:.81,halfLength:2.138,driven:'4x4',mainAxle:'front',onTheMove:true,
    ratios:[3.636,2.157,1.266,.885],finalDrive:3.889,reverse:3.583,
    clutchCapacity:195,idle:800,redline:5700,launchRise:2200,
    torque:[[0,62],[1000,112],[1800,132],[2400,136],[3000,134],[3800,126],[4600,116],[5200,watts(80*735.5,5200)],[5700,90],[6100,62]],
    flywheelInertia:.13,gearEfficiency:[.88,.87,.86,.85],
    drag:.48,maxSteer:.57,steeringRatio:18.8,brake:8.9,frontStiffness:53500,rearStiffness:49000,asphalt:.915,gravel:.69
  },
  sound:{cylinders:4,exhaustHz:360,warmth:1.26,synth:'ea81'},hood:{eye:[0,1.12,-.68],tilt:.083},chase:{height:1.88,distance:6.9}
})
// 1.6 twin-cam, five speeds and drive to the rear wheels.
const mx5=model('mx5',{
  id:'mazda-mx5',name:'Mazda MX-5 NA',trim:'MX-5',number:'89',era:'1990',engine:'1,597 cc',power:'115 hp',layout:'RWD',
  registration:'BBT 590',city:plateCity(1992),headlights:pair(.51,.7,-1.73),
  rearLights:{stop:[.6,.63,1.86],tail:[.66,.61,1.83],reverse:[.45,.63,1.89]},
  finishes:[['rojo','Rojo','#b3141b'],['blanco','Blanco','#e9e8e3'],['azul','Azul','#1d58a8',{fangs:true}],['verde','Verde inglés','#1c3a2c',{fangs:true}],['negro','Negro','#16171a']],
  dynamics:{
    suspension:roadster,track:1.4445,wheelRadius:.299,tyreWidth:.185,halfWidth:.838,halfLength:1.985,driven:'rear',
    ratios:[3.136,1.888,1.33,1,.814],finalDrive:4.3,reverse:3.758,
    clutchCapacity:195,idle:850,redline:7000,launchRise:2900,shift:{full:6550,part:4600,down:2950,light:1900},
    torque:[[0,48],[1000,88],[2000,112],[3000,124],[4000,131],[5500,135],[6000,131],[6500,watts(115*745.7,6500)],[7000,112],[7400,82]],
    flywheelInertia:.105,wheelInertia:.85,gearEfficiency:fiveSpeed,
    drag:.4,maxSteer:.6,steeringRatio:15,brake:9.7,frontStiffness:54500,rearStiffness:60500,asphalt:.975,gravel:.67
  },
  sound:{cylinders:4,exhaustHz:530,warmth:1.12},hood:{eye:[0,1.02,-.6],tilt:.083},chase:{height:1.68,distance:6.5}
})
// One-litre three-cylinder engine, five speeds and hardly any weight.
const sprint=model('sprint',{
  id:'chevrolet-sprint',name:'Chevrolet Sprint',trim:'Sprint',number:'33',era:'1991',engine:'993 cc',power:'48 hp',layout:'FWD',
  registration:'BHH 985',headlights:pair(.55,.65,-1.77),
  rearLights:{stop:[.6,.72,1.65],tail:[.6,.72,1.65],reverse:[.49,.63,1.67]},
  finishes:[['rojo','Rojo','#b0161c'],['verde','Verde oscuro','#17382d',{metallic:true,registration:'BFG 742'}],['blanco','Blanco','#e9e7e0'],['azul','Azul','#1f3f7c'],['gris','Gris','#7d8288',{metallic:true}]],
  dynamics:{
    suspension:{...compact,rollInertia:208,pitchInertia:720},track:1.323,wheelRadius:.27,tyreWidth:.155,halfWidth:.77,halfLength:1.872,
    ratios:[3.416,1.894,1.28,.914,.757],finalDrive:4.1,reverse:2.916,
    idle:850,redline:5900,launchRise:2500,
    torque:[[0,28],[1000,58],[2000,71],[3200,77],[4000,74],[4600,70.5],[5100,watts(48*745.7,5100)],[5700,54],[6200,38]],
    flywheelInertia:.08,wheelInertia:.55,gearEfficiency:fiveSpeed,
    drag:.4,maxSteer:.6,steeringRatio:18.4,brake:8.7,frontStiffness:40000,rearStiffness:36500,asphalt:.9,gravel:.65
  },
  sound:{cylinders:3,exhaustHz:455,warmth:.96},hood:{eye:[0,1.08,-.72],tilt:.083},chase:{height:1.78,distance:6.35}
})
// The three-door coupé, assembled in Bogotá, with the painted bumpers of the
// nineties: 1.5 with eight valves, 75 hp and five speeds.
const mazda323=model('mazda323',{
  id:'mazda-323-hatchback',name:'Mazda 323 Hatchback',trim:'323 Coupé',number:'15',era:'1990',engine:'1,498 cc',power:'75 hp',layout:'FWD',
  registration:'BBK 115',headlights:pair(.48,.66,-1.92),
  rearLights:{stop:[.62,.758,1.86],tail:[.66,.758,1.85],reverse:[.485,.678,1.865]},
  finishes:[['blanco','Blanco','#eceae4'],['rojo','Rojo','#b5151b'],['beige','Beige','#b9ae98',{metallic:true}],['azul','Azul','#1f3f72'],['verde','Verde oscuro','#1c3d33',{metallic:true}]],
  dynamics:{
    suspension:{...compact,rollInertia:262,pitchInertia:910},track:1.4026,wheelRadius:.285,tyreWidth:.16,halfWidth:.8225,halfLength:1.975,
    ratios:[3.416,1.842,1.29,.918,.731],finalDrive:4.105,reverse:3.214,
    clutchCapacity:165,idle:850,redline:6200,launchRise:2400,
    torque:[[0,42],[1000,88],[2000,109],[3000,117],[3500,118],[4500,110],[5500,watts(75*745.7,5500)],[6000,84],[6500,62]],
    flywheelInertia:.1,wheelInertia:.66,gearEfficiency:fiveSpeed,
    drag:.42,maxSteer:.59,steeringRatio:18.6,brake:8.9,frontStiffness:47000,rearStiffness:42500,asphalt:.92,gravel:.66
  },
  sound:{cylinders:4,exhaustHz:475,warmth:1.03},hood:{eye:[0,1.13,-.74],tilt:.083},chase:{height:1.82,distance:6.6}
})
// Sentra B13 with the GA16DE: twin cam, sixteen valves and no turbo. Power and
// torque are the maker's. The steps of the gearbox are an estimate.
const sentra=model('sentra',{
  id:'nissan-sentra',name:'Nissan Sentra',trim:'Sentra 1.6',number:'13',era:'1994',engine:'1,597 cc',power:'110 hp',layout:'FWD',
  registration:'BGN 164',headlights:pair(.52,.625,-2.0),
  rearLights:{stop:[.65,.752,2.115],tail:[.67,.752,2.108],reverse:[.465,.752,2.15]},
  finishes:[['blanco','Blanco','#eae8e2'],['gris','Gris','#878c90',{metallic:true}],['rojo','Rojo','#9c151b'],['azul','Azul','#22395f',{metallic:true}],['verde','Verde oscuro','#1f3b34',{metallic:true}],['champana','Champaña','#b5a68c',{metallic:true}]],
  dynamics:{
    suspension:{...compact,rollInertia:300,pitchInertia:1120},track:1.4375,wheelRadius:.288,tyreWidth:.175,halfWidth:.833,halfLength:2.157,
    ratios:[3.333,1.955,1.286,.926,.733],finalDrive:3.895,reverse:3.417,
    clutchCapacity:200,idle:800,redline:6600,launchRise:2500,shift:{full:6200,part:4300,down:2700,light:1800},
    torque:[[0,50],[1000,100],[2000,124],[3000,135],[4000,140],[5000,136],[6000,watts(110*745.7,6000)],[6500,116],[7000,82]],
    flywheelInertia:.115,wheelInertia:.74,gearEfficiency:fiveSpeed,
    drag:.41,maxSteer:.58,steeringRatio:17.8,brake:9.1,frontStiffness:53000,rearStiffness:47500,asphalt:.935,gravel:.665
  },
  sound:{cylinders:4,exhaustHz:480,warmth:1.05},hood:{eye:[0,1.15,-.76],tilt:.083},chase:{height:1.84,distance:6.95}
})
// Peñix's cherry red two-door, with its real number plate, by leave of its
// owner. The figures are the owner's too: GA16DE with a Garrett T2 and an intercooler, 180 hp,
// five speeds and an open differential, a 2.5-inch steel exhaust, Manzo springs
// and 15-inch Toyo R888R. It still has the factory injection computer, so the rev
// limit is the factory's. The torque curve is an estimate.
const sentraCoupe=model('sentracoupe',{
  id:'nissan-sentra-coupe',almanejo:true,name:'Nissan Sentra Coupé',trim:'Sentra Turbo',number:'93',era:'1993',engine:'1,597 cc turbo',power:'180 hp',layout:'FWD',
  registration:'BFQ 293',city:'BOGOTA D.C.',headlights:pair(.52,.621,-2.0),
  rearLights:{stop:[.65,.748,2.115],tail:[.67,.748,2.108],reverse:[.465,.748,2.15]},
  finishes:[['rojo','Rojo cereza','#92172c',{metallic:true}]],
  dynamics:{
    suspension:{...lowered,rollInertia:296,pitchInertia:1120},track:1.4375,wheelRadius:.288,tyreWidth:.195,halfWidth:.833,halfLength:2.162,
    ratios:[3.333,1.955,1.286,.926,.733],finalDrive:3.895,reverse:3.417,
    clutchCapacity:330,idle:900,redline:6600,launchRise:2900,shift:{full:6250,part:4500,down:2900,light:1900},
    torque:[[0,48],[1000,98],[1900,146],[2700,208],[3300,238],[4500,236],[5300,227],[6000,watts(180*745.7,6000)],[6600,176],[7100,116]],
    flywheelInertia:.11,wheelInertia:.78,gearEfficiency:fiveSpeed,
    drag:.42,maxSteer:.58,steeringRatio:16.8,brake:9.6,frontStiffness:61000,rearStiffness:55000,asphalt:1.03,gravel:.625
  },
  sound:{cylinders:4,exhaustHz:400,warmth:1.18,sixteenValve:true,turbo:{...penixTurbo,hz:2250,level:.075,blowOff:true}},hood:{eye:[0,1.146,-.76],tilt:.083},chase:{height:1.83,distance:6.9}
})
// Pipe's own car, "El Nalgas": the last and best equipped Renault 9 of Sofasa,
// with the 1.6 C2L, its double carburettor and five speeds. Power and torque
// are the ones Juan gave; the ratios are those of the 1.6 sold in Argentina.
const r9=model('r9',{
  id:'renault-9-maximo',name:'Renault 9 Máximo',almanejo:true,trim:'Máximo',number:'93',era:'1993',engine:'1,565 cc',power:'74 hp',layout:'FWD',
  registration:'PIP 993',headlights:pair(.53,.637,-1.93),
  rearLights:{stop:[.6,.757,1.985],tail:[.7,.757,1.97],reverse:[.31,.836,1.99]},
  finishes:[['blanco','Blanco','#ecebe4']],
  dynamics:{
    suspension:{...compact,rollInertia:278,pitchInertia:985},track:1.388,wheelRadius:.2875,tyreWidth:.175,halfWidth:.825,halfLength:2.0315,
    ratios:[3.727,2.052,1.32,.967,.794],finalDrive:4.066,reverse:3.545,
    clutchCapacity:175,idle:800,redline:5800,launchRise:2200,
    torque:[[0,45],[1000,97],[2000,121],[3000,128],[3800,123],[4400,115],[5000,watts(74*745.7,5000)],[5500,90],[6000,68]],
    flywheelInertia:.12,wheelInertia:.7,gearEfficiency:fiveSpeed,
    drag:.43,maxSteer:.58,steeringRatio:20,brake:8.8,frontStiffness:49000,rearStiffness:44000,asphalt:.92,gravel:.66
  },
  sound:{cylinders:4,exhaustHz:425,warmth:1.14},hood:{eye:[0,1.14,-.76],tilt:.083},chase:{height:1.84,distance:6.7}
})
// 300 D, as its badges say: the five-cylinder OM617 diesel, four speeds.
const w123=model('w123',{
  id:'mercedes-w123',name:'Mercedes-Benz W123',trim:'300 D',number:'23',era:'1981',engine:'2,998 cc',power:'88 PS',layout:'RWD',
  registration:'AMB 123',headlights:pair(.51,.68,-2.03),
  rearLights:{stop:[.62,.68,2.45],tail:[.7,.68,2.42],reverse:[.42,.68,2.45]},
  // Tan cabin unless the finish asks for the blue one.
  finishes:[['naranja','Naranja','#b5481c'],['marfil','Marfil','#e2dac3'],['azul','Azul','#23405f',{cabin:'azul'}],['verde','Verde','#36473a'],['plata','Plata','#a7abad',{cabin:'azul',metallic:true}]],
  dynamics:{
    suspension:executive,track:1.4534,wheelRadius:.3155,tyreWidth:.195,halfWidth:.893,halfLength:2.3625,driven:'rear',
    ratios:[3.9,2.3,1.41,1],finalDrive:3.46,reverse:3.66,
    idle:720,redline:4900,launchRise:1500,
    torque:[[0,95],[800,140],[1600,166],[2400,172],[3000,169],[3700,157],[4400,watts(88*735.5,4400)],[4900,112],[5300,62]],
    flywheelInertia:.24,wheelInertia:1.05,gearEfficiency:[.89,.88,.88,.89],clutchCapacity:270,
    shift:{full:4450,part:3400,down:1900,light:1550},
    drag:.58,maxSteer:.6,steeringRatio:18.5,brake:9.1,frontStiffness:69000,rearStiffness:75500,asphalt:.92,gravel:.655
  },
  sound:{cylinders:5,exhaustHz:340,warmth:1.24,synth:'om617',diesel:true},hood:{eye:[0,1.2,-.8],tilt:.083},chase:{height:1.95,distance:7.5}
})
// 2002 ti, twin carburettors and four speeds.
const bmw2002=model('bmw2002',{
  id:'bmw-2002',name:'BMW 2002 ti',trim:'2002 ti',number:'02',era:'1970',engine:'1,990 cc',power:'120 PS',layout:'RWD',
  registration:'EKA 202',headlights:pair(.587,.598,-1.9),
  rearLights:{stop:[.615,.645,2.17],tail:[.615,.645,2.17],reverse:[.5,.6,2.18]},
  finishes:[['naranja','Naranja','#c4501a'],['blanco','Blanco','#e8e5da'],['azul','Azul','#24508a'],['verde','Verde','#4a7a3a'],['rojo','Rojo','#9f1c1c']],
  dynamics:{
    suspension:semiTrailing,track:1.3652,wheelRadius:.289,tyreWidth:.165,halfWidth:.795,halfLength:2.115,driven:'rear',
    ratios:[3.835,2.053,1.345,1],finalDrive:3.64,reverse:4.18,
    clutchCapacity:235,idle:900,redline:6300,launchRise:2500,shift:{full:5950,part:4290,down:2540,light:1840,spin:3710},
    torque:[[0,58],[1000,118],[2000,151],[3000,165],[3600,167],[4500,162],[5500,watts(120*735.5,5500)],[6000,130],[6600,86]],
    flywheelInertia:.135,wheelInertia:.8,gearEfficiency:[.9,.89,.88,.88],
    drag:.44,maxSteer:.58,steeringRatio:16.5,brake:9,frontStiffness:49000,rearStiffness:76000,asphalt:.94,gravel:.66
  },
  sound:{cylinders:4,exhaustHz:455,warmth:1.22,twinCarbs:true},hood:{eye:[0,1.1,-.72],tilt:.083},chase:{height:1.82,distance:6.9}
})
// Phase two, assembled in Envigado by Sofasa: 1.2 D4F with sixteen valves and
// a five-speed box with the ratios of the Clio II that shares the engine. These
// teeth, 11/37 22/41 28/37 34/35 39/32, give its published 7.5, 13.6, 19.2, 24.6
// and 30.9 km/h at 1,000 rpm with a 15/61 final drive.
const soho={edition:'soho',registration:'CXO 209',number:'21'},xbox={edition:'xbox',registration:'RCX 360',number:'360'}
const twingo=model('twingo',{
  id:'renault-twingo',name:'Renault Twingo',trim:'Twingo',number:'12',era:'2009',engine:'1,149 cc',power:'75 hp',layout:'FWD',
  registration:'CTW 126',headlights:pair(.5,.665,-1.6),
  rearLights:{stop:[.65,.78,1.55],tail:[.65,.72,1.56],reverse:[.65,.66,1.57]},
  finishes:[['platino','Gris platino','#a7abaf',{metallic:true}],['blanco','Blanco ártico','#eceeed'],['rojo','Rojo','#a5161f'],['azul','Azul','#1d4793'],
    ['soho-negro','SoHo negro nacarado','#111215',soho],['soho-platino','SoHo gris platino','#a7abaf',{...soho,metallic:true}],
    ['xbox-negro','Xbox 360 negro nacarado','#111215',xbox],['xbox-eclipse','Xbox 360 gris eclipse','#4a4d52',{...xbox,metallic:true}],
    ['xbox-blanco','Xbox 360 blanco ártico','#eceeed',xbox]],
  dynamics:{
    suspension:{...compact,rollInertia:236,pitchInertia:790},track:1.394,wheelRadius:.278,tyreWidth:.155,halfWidth:.815,halfLength:1.717,
    ratios:[3.364,1.864,1.321,1.029,.8205],finalDrive:4.067,reverse:3.545,
    idle:750,redline:6200,launchRise:2400,
    torque:[[0,34],[1000,72],[2000,90],[3000,100],[3500,103],[4250,105],[4900,101],[5500,watts(75*735.5,5500)],[6000,80],[6500,56]],
    flywheelInertia:.09,wheelInertia:.64,gearEfficiency:fiveSpeed,
    drag:.42,maxSteer:.59,steeringRatio:17.8,brake:8.9,frontStiffness:44000,rearStiffness:39800,asphalt:.92,gravel:.655
  },
  sound:{cylinders:4,exhaustHz:490,warmth:.95},hood:{eye:[0,1.2,-.98],tilt:.083},chase:{height:1.82,distance:6.3}
})
// The hot hatch of the nineties: 1.3 twin-cam with sixteen valves, 810 kg.
const swift=model('swift',{
  id:'chevrolet-swift-twincam',name:'Chevrolet Swift Twincam',trim:'El Matagomelos',number:'16',era:'1992',engine:'1,298 cc',power:'101 hp',layout:'FWD',
  registration:'BBK 313',headlights:pair(.50,.630,-1.80),
  rearLights:{stop:[.47,.675,1.73],tail:[.47,.675,1.73],reverse:[.24,.675,1.74]},
  finishes:[['rojo','Rojo','#b0161c'],['blanco','Blanco','#e9e8e2'],['negro','Negro','#17181a'],['azul','Azul','#1d3f86'],['plata','Plata','#a6aaae']],
  dynamics:{
    // The Twincam's thicker rear bar: the nose turns in and the inside front
    // wheel stays loaded enough to put the power down.
    suspension:{...compact,rollInertia:236,pitchInertia:800,tyreResponse:.25,
      front:{...compact.front,bar:4600},rear:{...compact.rear,bar:6500}},track:1.388,wheelRadius:.283,tyreWidth:.175,halfWidth:.795,halfLength:1.826,
    ratios:[3.416,1.894,1.28,.914,.757],finalDrive:4.1,reverse:2.916,
    clutchCapacity:160,idle:900,redline:7400,launchRise:3000,shift:{full:6750,part:4700,down:3050,light:1900},
    torque:[[0,36],[1000,72],[2000,92],[3000,102],[4000,109],[4950,113],[5800,111],[6450,watts(101*745.7,6450)],[7000,100],[7600,76]],
    flywheelInertia:.08,wheelInertia:.68,gearEfficiency:fiveSpeed,
    drag:.4,maxSteer:.6,steeringRatio:16.5,brake:9.4,frontStiffness:47500,rearStiffness:42500,asphalt:.96,gravel:.67
  },
  sound:{cylinders:4,exhaustHz:500,warmth:1.06},hood:{eye:[0,1.15,-.72],tilt:.083},chase:{height:1.8,distance:6.4}
})
// Kia Grand Eko Taxi, the plain Picanto that works the streets of Bogotá: the
// one-litre three-cylinder with the maker's ratios for its five-speed box.
const picanto=model('picanto',{
  id:'kia-picanto-taxi',name:'Kia Picanto Taxi',trim:'Picanto',number:'28',era:'2021',engine:'998 cc',power:'66 hp',layout:'FWD',
  registration:'VUS 222',headlights:pair(.555,.755,-1.63),
  rearLights:{stop:[.62,.9,1.58],tail:[.64,.8,1.58],reverse:[.55,.59,1.68]},
  finishes:[['amarillo','Amarillo taxi','#f8ba00',{publicService:true}]],
  dynamics:{
    suspension:{...compact,rollInertia:246,pitchInertia:850},track:1.408,wheelRadius:.2916,tyreWidth:.175,halfWidth:.8,halfLength:1.7975,
    ratios:[3.909,2.056,1.269,.964,.774],finalDrive:4.235,reverse:3.636,
    idle:800,redline:6300,launchRise:2400,
    torque:[[0,30],[1000,66],[2000,85],[3000,93],[3750,95],[4600,91.5],[5500,watts(66*745.7,5500)],[6000,74],[6500,52]],
    flywheelInertia:.09,wheelInertia:.72,gearEfficiency:fiveSpeed,
    drag:.41,maxSteer:.59,steeringRatio:15.8,brake:9.4,frontStiffness:47000,rearStiffness:42500,asphalt:.935,gravel:.655
  },
  sound:{cylinders:3,exhaustHz:430,warmth:.98},hood:{eye:[0,1.24,-.98],tilt:.083},chase:{height:1.88,distance:6.4}
})
// The private Picanto GT-Line, as in the maker's Colombian leaflet: 1.25 with
// four cylinders, 83 hp at 6,000 rpm and 122 N m at 4,000, five speeds with
// these ratios, 887 kg, 185/55 R15 and the bigger front discs. The shell comes
// from the same source as the taxi, with its red trim and alloys.
const picantogt=model('picantogt',{
  id:'kia-picanto-gt-line',name:'Kia Picanto GT-Line',trim:'GT-Line 1.25',number:'25',era:'2022',engine:'1,248 cc',power:'83 hp',layout:'FWD',
  registration:'LJX 482',headlights:pair(.555,.755,-1.63),
  rearLights:{stop:[.62,.9,1.58],tail:[.64,.8,1.58],reverse:[.55,.59,1.68]},
  finishes:[['blanco','Blanco','#ecece8'],['rojo','Rojo','#b0141c'],['gris','Gris titanio','#55595c',{metallic:true}],['plata','Plata','#b0b4b8',{metallic:true}],['azul','Azul','#1d4f9c',{metallic:true}],['negro','Negro','#141517']],
  dynamics:{
    suspension:{...compact,rollInertia:248,pitchInertia:856},track:1.408,wheelRadius:.2923,tyreWidth:.185,halfWidth:.8,halfLength:1.7975,
    ratios:[3.545,1.895,1.192,.906,.719],finalDrive:4.235,reverse:3.636,
    clutchCapacity:165,idle:780,redline:6400,launchRise:2450,
    torque:[[0,40],[1000,86],[2000,108],[3000,117.5],[4000,122],[5000,114],[6000,watts(83*745.7,6000)],[6400,87],[6900,60]],
    flywheelInertia:.1,wheelInertia:.76,gearEfficiency:fiveSpeed,
    drag:.41,maxSteer:.59,steeringRatio:15.2,brake:9.7,frontStiffness:51000,rearStiffness:46000,asphalt:.955,gravel:.66
  },
  sound:{cylinders:4,exhaustHz:480,warmth:1},hood:{eye:[0,1.24,-.98],tilt:.083},chase:{height:1.88,distance:6.4}
})
// The K13 made in Aguascalientes, Mexico, as sold in Colombia in Advance trim:
// HR16DE of 78 by 83.6 mm, 106 hp at 5,600 rpm and 142 N m at 4,000, with the
// five ratios of the Colombian leaflet and 15-inch alloys.
const march=model('march',{
  id:'nissan-march',name:'Nissan March',trim:'March 1.6',number:'13',era:'2012',engine:'1,598 cc',power:'106 hp',layout:'FWD',
  registration:'RHR 016',headlights:pair(.58,.79,-1.7),
  rearLights:{stop:[.64,.86,1.66],tail:[.64,.78,1.68],reverse:[.64,.74,1.69]},
  finishes:[['rojo','Rojo','#a8141c'],['azul','Azul','#1f5f8f',{metallic:true}],['plata','Plata','#adb1b5',{metallic:true}],['blanco','Blanco','#ebebe7'],['gris','Gris oscuro','#4b4e53',{metallic:true}],['negro','Negro','#141517']],
  dynamics:{
    suspension:{...compact,rollInertia:268,pitchInertia:905},track:1.397,wheelRadius:.2988,tyreWidth:.175,halfWidth:.8325,halfLength:1.89,
    ratios:[3.727,2.048,1.393,1.029,.821],finalDrive:4.067,reverse:3.545,
    clutchCapacity:182,idle:750,redline:6400,launchRise:2500,
    torque:[[0,46],[1000,100],[2000,126],[3000,137],[4000,142],[4800,140],[5600,watts(106*745.7,5600)],[6200,116],[6700,84]],
    flywheelInertia:.11,wheelInertia:.74,gearEfficiency:fiveSpeed,
    drag:.41,maxSteer:.6,steeringRatio:16.4,brake:9.5,frontStiffness:51500,rearStiffness:46500,asphalt:.95,gravel:.665
  },
  sound:{cylinders:4,exhaustHz:505,warmth:1},hood:{eye:[0,1.24,-.86],tilt:.083},chase:{height:1.88,distance:6.5}
})
// The Active of 2002: three doors, 1.4 with eight valves.
const corsa=model('corsa',{
  id:'chevrolet-corsa',name:'Chevrolet Corsa Active',trim:'Active 1.4',number:'14',era:'2002',engine:'1,389 cc',power:'84 hp',layout:'FWD',
  registration:'CGB 197',headlights:pair(.55,.655,-1.8),
  rearLights:{stop:[.66,.85,1.6],tail:[.66,.70,1.62],reverse:[.66,.77,1.62]},
  finishes:[['rojo','Rojo','#b8121e'],['plata','Plata','#a9adb1',{metallic:true}],['champana','Champaña','#b3a78f',{metallic:true}],['blanco','Blanco','#ebeae5'],['azul','Azul','#234a94']],
  dynamics:{
    suspension:{...compact,rollInertia:262,pitchInertia:905},track:1.388,wheelRadius:.2806,tyreWidth:.165,halfWidth:.804,halfLength:1.870,
    ratios:[3.55,1.96,1.3,.89,.71],finalDrive:4.18,reverse:3.31,
    clutchCapacity:160,idle:850,redline:6200,launchRise:2400,
    torque:[[0,42],[1000,84],[2000,106],[3000,114],[3600,114],[4500,110],[5300,104],[6000,watts(84*745.7,6000)],[6500,72]],
    flywheelInertia:.1,wheelInertia:.66,gearEfficiency:fiveSpeed,
    drag:.41,maxSteer:.6,steeringRatio:18,brake:9,frontStiffness:47500,rearStiffness:42500,asphalt:.93,gravel:.66
  },
  sound:{cylinders:4,exhaustHz:450,warmth:1},hood:{eye:[0,1.16,-.76],tilt:.083},chase:{height:1.84,distance:6.5}
})
// The Topolino: a Zastava 750 assembled in Bogotá by the CCA from August 1977.
// 767 cc behind the rear axle, 25 PS and the box of the Fiat 600 D.
const fiat750z=model('fiat750z',{
  id:'fiat-750z',name:'Fiat 750Z',trim:'Topolino',number:'75',era:'1977',engine:'767 cc',power:'25 PS',layout:'RWD',
  registration:'AFT 750',headlights:pair(.486,.638,-1.5),
  rearLights:{stop:[.51,.49,1.63],tail:[.51,.49,1.63],reverse:[.51,.57,1.61]},
  finishes:[['rojo-oscuro','Rojo oscuro','#6d1218'],['naranja','Naranja','#d4581a'],['crema','Crema','#e6d9ae'],['blanco','Blanco','#e9e7de'],['azul','Azul','#6f9dbd'],['rojo','Rojo','#a3201c'],['verde','Verde','#7d9a78']],
  dynamics:{
    suspension:{...semiTrailing,rollInertia:178,pitchInertia:590},track:1.16,wheelRadius:.268,tyreWidth:.132,halfWidth:.69,halfLength:1.651,driven:'rear',
    ratios:[3.385,2.055,1.333,.896],finalDrive:4.875,reverse:4.275,
    clutchCapacity:80,idle:850,redline:5200,launchRise:2200,shift:{full:4750,part:3600,down:2350,light:1750},
    torque:[[0,20],[1000,42],[2000,51],[2600,52],[3500,46.5],[4600,watts(25*735.5,4600)],[5200,28],[5600,18]],
    flywheelInertia:.075,wheelInertia:.5,gearEfficiency:[.89,.88,.87,.86],
    drag:.42,maxSteer:.6,steeringRatio:15.5,brake:8.2,frontStiffness:31000,rearStiffness:46000,asphalt:.9,gravel:.65
  },
  sound:{cylinders:4,exhaustHz:520,warmth:1.12},hood:{eye:[0,1.1,-.66],tilt:.083},chase:{height:1.75,distance:5.9}
})
// The Volkswagen Sedán made in Puebla, in Clásico trim. 1,584 cc behind the
// rear axle with Digifant injection: 44 hp at 4,000 rpm and 98.1 N m at 2,200.
const escarabajo=model('escarabajo',{
  id:'volkswagen-escarabajo',name:'Volkswagen Escarabajo 1600i',trim:'Clásico',number:'97',era:'1997',engine:'1,584 cc',power:'44 hp',layout:'RWD',
  registration:'BMX 197',headlights:pair(.533,.612,-1.7),
  rearLights:{stop:[.55,.64,1.78],tail:[.55,.64,1.78],reverse:[.55,.56,1.80]},
  finishes:[['verde','Verde Perlado','#1f4637',{metallic:true}],['azul','Azul Marítimo','#141c38'],['plata','Plata Tornasol','#b7b2a4',{metallic:true}],['blanco','Blanco Brillante','#ecebe6'],['rojo','Rojo Verona','#b3121c'],['negro','Negro Ónix','#0d0d0f']],
  dynamics:{
    suspension:{...semiTrailing,rollInertia:240,pitchInertia:890},track:1.33,wheelRadius:.3135,tyreWidth:.155,halfWidth:.777,halfLength:2.036,driven:'rear',
    ratios:[3.78,2.06,1.26,.93],finalDrive:3.875,reverse:4.01,
    clutchCapacity:135,idle:850,redline:4800,launchRise:2000,shift:{full:4350,part:3200,down:2100,light:1600},
    torque:[[0,40],[1000,84],[1600,95],[2200,98.1],[2800,96.5],[3400,88],[4000,watts(44*745.7,4000)],[4500,64],[4800,53],[5200,34]],
    flywheelInertia:.11,wheelInertia:.72,gearEfficiency:[.89,.88,.87,.86],
    drag:.52,maxSteer:.6,steeringRatio:14.34,brake:8.6,frontStiffness:38000,rearStiffness:60500,asphalt:.9,gravel:.67
  },
  sound:{cylinders:4,exhaustHz:400,warmth:1.2,synth:'vw1600'},hood:{eye:[0,1.22,-.66],tilt:.083},chase:{height:1.88,distance:6.6}
})
// Colmotores built the Dodge Aspen in Bogotá and sold it as the new Dart. The
// 225 slant six, "el borracho" for the way it leans, with the overdrive
// four-speed box: third is direct and fourth is for the highway. Net output of
// the engines without emission gear.
const plain={cabin:'#302f2d'}
const dart=model('dart',{
  id:'dodge-dart',name:'Dodge Dart',trim:'Slant Six',number:'25',era:'1979',engine:'3,687 cc',power:'110 hp',layout:'RWD',
  registration:'AID 225',headlights:pair(.72,.68,-2.2),
  rearLights:{stop:[.68,.69,2.66],tail:[.68,.69,2.66],reverse:[.42,.69,2.66]},
  finishes:[['beige','Beige','#cdbb93',plain],['verde','Verde','#4d6245',plain],['blanco','Blanco','#e8e5da',plain],['naranja','Naranja','#b9501f',plain],['azul','Azul','#5f7f9b',{cabin:'#8496a6',lining:'#b9c1c8'}]],
  dynamics:{
    suspension:boulevard,track:1.5496,wheelRadius:.335,tyreWidth:.195,halfWidth:.931,halfLength:2.555,driven:'rear',
    ratios:[3.09,1.67,1,.73],finalDrive:3.23,reverse:3,
    clutchCapacity:335,idle:700,redline:4700,launchRise:1500,shift:{full:4250,part:2900,down:1700,light:1250},
    torque:[[0,130],[800,212],[1400,243],[2000,251],[2600,247],[3200,230],[4000,watts(110*745.7,4000)],[4400,166],[4800,112],[5200,60]],
    flywheelInertia:.22,wheelInertia:1.25,gearEfficiency:[.88,.88,.92,.86],
    drag:.6,maxSteer:.6,steeringRatio:20.5,brake:8.7,frontStiffness:70500,rearStiffness:78500,asphalt:.885,gravel:.65
  },
  sound:{cylinders:6,exhaustHz:315,warmth:1.26,synth:'slant6'},hood:{eye:[0,1.18,-.72],tilt:.083},chase:{height:1.95,distance:7.8}
})
// The top of the range: 318 LA V8, three-speed TorqueFlite, vinyl top, velour
// and a wooden face on the dash.
const special=(vinyl,velour,cabin,extra)=>({vinyl,velour,cabin,metallic:true,...extra})
const dartse=model('dartse',{
  shape:'dart',edition:'se',
  id:'dodge-dart-special-edition',name:'Dodge Dart Special Edition',trim:'Special Edition V8',number:'318',era:'1979',engine:'5,211 cc',power:'150 hp',layout:'RWD',
  registration:'AIF 318',headlights:pair(.72,.68,-2.2),
  rearLights:{stop:[.68,.69,2.66],tail:[.68,.69,2.66],reverse:[.42,.69,2.66]},
  finishes:[['vino','Vino tinto','#5a1620',special('#3a1217','#a3845f','#b9986f')],['cafe','Café','#5b3d28',special('#d3bd94','#a3845f','#b9986f')],['plata','Plata','#a3a7ab',special('#17181a','#6f1f2a','#4a161e')],
    ['azul','Azul noche','#1d2c4c',special('#e2ddcc','#2c4470','#22314c')],['negro','Negro','#131416',special('#131416','#6f1f2a','#4a161e',{metallic:false})]],
  dynamics:{
    suspension:{...boulevard,rollInertia:570,pitchInertia:2500},track:1.5496,wheelRadius:.335,tyreWidth:.205,halfWidth:.931,halfLength:2.555,driven:'rear',
    ratios:[2.45,1.45,1],finalDrive:2.71,reverse:2.22,converter:1.95,
    clutchCapacity:460,idle:680,redline:4900,launchRise:1450,shift:{full:4300,part:2800,down:1200,light:950,spin:2600},
    torque:[[0,190],[800,308],[1600,352],[2200,348],[2800,329],[3400,300],[4000,watts(150*745.7,4000)],[4500,218],[5000,140],[5400,70]],
    flywheelInertia:.27,wheelInertia:1.3,gearEfficiency:[.87,.88,.9],
    drag:.6,maxSteer:.6,steeringRatio:17.5,brake:8.7,frontStiffness:73500,rearStiffness:81500,asphalt:.895,gravel:.65
  },
  sound:{cylinders:8,exhaustHz:300,warmth:1.32,synth:'la318'},hood:{eye:[0,1.18,-.72],tilt:.083},chase:{height:1.95,distance:7.8}
})
// Familia Astina abroad: five doors, pop-up lamps and the 1.8 single-cam with
// sixteen valves. The ratios are those of the F25M-R box behind this engine.
const mazda323f=model('mazda323f',{
  id:'mazda-323f',name:'Mazda 323 “Astina”',trim:'323F',number:'32',era:'1992',engine:'1,840 cc',power:'103 hp',layout:'FWD',
  registration:'BDP 419',headlights:pair(.52,.64,-2),
  rearLights:{stop:[.52,.72,1.95],tail:[.6,.72,1.93],reverse:[.44,.76,1.97]},
  finishes:[['rojo','Rojo','#a3151b'],['blanco','Blanco','#e9e8e3'],['negro','Negro','#17181a'],['azul','Azul','#1d3a72',{metallic:true,registration:'FTL 442'}],['plata','Plata','#a9adb1',{metallic:true}]],
  dynamics:{
    suspension:{...compact,rollInertia:304,pitchInertia:1120},track:1.4325,wheelRadius:.289,tyreWidth:.185,halfWidth:.84,halfLength:2.13,
    ratios:[3.416,1.842,1.29,.918,.731],finalDrive:4.105,reverse:3.214,
    clutchCapacity:210,idle:800,redline:6300,launchRise:2500,
    torque:[[0,54],[1000,108],[2000,132],[3000,143],[4000,147],[4800,141],[5500,watts(103*735.5,5500)],[6000,114],[6300,98],[6700,68]],
    flywheelInertia:.125,wheelInertia:.8,gearEfficiency:fiveSpeed,
    drag:.39,maxSteer:.58,steeringRatio:17,brake:9.5,frontStiffness:58000,rearStiffness:52000,asphalt:.955,gravel:.668
  },
  sound:{cylinders:4,exhaustHz:475,warmth:1.08},hood:{eye:[0,1.05,-.72],tilt:.083},chase:{height:1.8,distance:6.8}
})
// Tow truck with a flat bed and a car on it. 4HF1 diesel with direct injection
// and no turbo. The steps of the gearbox and every weight are estimates.
const npr=model('npr',{
  id:'chevrolet-npr-camabaja',name:'Chevrolet NPR Camabaja',trim:'NPR',number:'98',era:'1998',engine:'4,334 cc',power:'115 hp',layout:'RWD',
  registration:'SKG 598',headlights:pair(.76,.875,-3.44),
  rearLights:{stop:[.88,.7,4.02],tail:[.88,.7,4.02],reverse:[.615,.7,4.02]},
  finishes:[['blanco','Blanco','#eceae4'],['azul','Azul','#24508a'],['rojo','Rojo','#a8171d'],['verde','Verde','#2f6b4a']].map(f=>[...f,{publicService:true,cargo}]),
  dynamics:{
    suspension:hauler,track:1.8854,wheelRadius:.4267,tyreWidth:.24,halfWidth:1.14,halfLength:3.81,driven:'rear',
    ratios:[5.016,2.672,1.585,1,.77],finalDrive:5.571,reverse:4.783,
    idle:650,redline:3400,launchRise:850,
    torque:[[0,150],[700,222],[1200,267],[1800,285],[2400,275],[2900,262],[3200,watts(115*745.7,3200)],[3450,205],[3750,70]],
    flywheelInertia:.85,wheelInertia:6.5,gearEfficiency:[.88,.88,.87,.9,.87],clutchCapacity:460,
    shift:{full:3080,part:2350,down:1330,light:1080},
    exhaustBrake:{torque:150,rated:3200,low:1800,high:3050},
    drag:2.3,maxSteer:.62,steeringRatio:22,brake:7.3,brakeBias:.55,frontStiffness:215000,rearStiffness:255000,asphalt:.8,gravel:.6
  },
  sound:{cylinders:4,exhaustHz:300,warmth:1.3,synth:'isuzu4hf1',diesel:true},hood:{eye:[0,1.95,-3.42],tilt:.12},chase:{height:3.7,distance:12.2}
})
// Captiva Sport from Ramos Arizpe, Mexico, the twin of the Saturn Vue and the
// Opel Antara: 2.4 Ecotec and the six-speed automatic, in the LS trim of 2012.
const captiva=model('captiva',{
  id:'chevrolet-captiva-sport',name:'Chevrolet Captiva Sport',trim:'Captiva Sport 2.4',number:'24',era:'2012',engine:'2,384 cc',power:'182 hp',layout:'FWD',
  registration:'MCS 240',headlights:pair(.62,.87,-2.02),
  rearLights:{stop:[.72,1.12,1.98],tail:[.72,.92,2.02],reverse:[.7,.98,2.03]},
  finishes:[['plata','Plata','#a5a9ad',{metallic:true}],['blanco','Blanco','#ebebe7'],['negro','Negro','#141517',{metallic:true}],['azul','Azul','#1f3a6e',{metallic:true}],['rojo','Rojo','#8a141c',{metallic:true}]],
  dynamics:{
    suspension:crossover,track:1.55,wheelRadius:.3585,tyreWidth:.235,halfWidth:.925,halfLength:2.288,
    ratios:[4.584,2.964,1.912,1.446,1,.746],finalDrive:3.53,reverse:2.943,converter:1.9,
    clutchCapacity:330,idle:700,redline:7000,launchRise:1700,shift:{full:6500,part:3400,down:2100,light:1400,spin:3000},
    torque:[[0,90],[1000,165],[2000,205],[3000,221],[4000,229],[4900,233],[5800,217],[6700,watts(182*745.7,6700)],[7000,178],[7400,105]],
    flywheelInertia:.17,wheelInertia:1.45,gearEfficiency:[.87,.88,.89,.89,.9,.88],
    drag:.62,maxSteer:.58,steeringRatio:16.4,brake:9.3,frontStiffness:86000,rearStiffness:79000,asphalt:.94,gravel:.68
  },
  sound:{cylinders:4,exhaustHz:415,warmth:1.04},hood:{eye:[0,1.36,-.98],tilt:.083},chase:{height:2.1,distance:7.2}
})
// Eighth Hilux in the 2.8 diesel 4x4 automatic sold in Colombia, built in
// Argentina. Power, torque, gears, weight, tyres and sizes follow the maker's
// Colombian sheet of October 2018; the final drive, the Australian one. The
// torque between its peaks, the suspension, the split of the weight and the
// drag are estimates. The plate is made up. The body is adapted from the model
// of David_Holiday (CC BY 4.0).
const hilux=model('hilux',{
  id:'toyota-hilux',name:'Toyota Hilux',trim:'Hilux 2.8 4×4',number:'19',era:'2019',engine:'2,755 cc',power:'174 hp',layout:'4×4',
  registration:'FRV 280',headlights:pair(.56,.955,-2.28),
  rearLights:{stop:[.78,1.13,2.66],tail:[.78,1.13,2.66],reverse:[.74,.90,2.71]},
  finishes:[['blanco','Blanco','#ebebe7'],['plata','Plata','#b4b7ba',{metallic:true}],['gris','Gris','#55585c',{metallic:true}],['negro','Negro','#141517',{metallic:true}],['rojo','Rojo','#8a141a',{metallic:true}],['azul','Azul','#1d3a66',{metallic:true}]],
  dynamics:{
    suspension:pickup4x4,track:1.5425,wheelRadius:.388,tyreWidth:.265,halfWidth:.9275,halfLength:2.6675,driven:'4x4',
    ratios:[3.6,2.09,1.488,1,.687,.58],finalDrive:3.909,reverse:3.732,converter:1.85,
    clutchCapacity:600,idle:750,redline:4400,launchRise:900,shift:{full:3850,part:2450,down:1450,light:1200,spin:2500},
    torque:[[0,140],[800,240],[1200,360],[1600,450],[2400,450],[2900,408],[3400,watts(174*745.7,3400)],[3900,300],[4400,215],[4800,90]],
    flywheelInertia:.32,wheelInertia:2.1,gearEfficiency:[.85,.86,.87,.88,.87,.86],
    drag:.74,maxSteer:.58,steeringRatio:18,brake:8.6,brakeBias:.66,frontStiffness:92000,rearStiffness:88000,asphalt:.88,gravel:.71
  },
  sound:{cylinders:4,exhaustHz:240,warmth:1,synth:'toyota1gd',diesel:true},hood:{eye:[0,1.60,-1.02],tilt:.1},chase:{height:2.45,distance:8.3}
})
// The “mamavan de Yarix”: a third-generation Carens (RP) in light grey,
// with the nose sold from 2017 and an aluminium basket on the roof. The body
// is adapted from the model of teenlin3 (CC BY 4.0). Colombia had it with the 2.0 petrol
// engine of 150 hp, seven seats and a six-speed automatic. Sizes, kerb mass
// and tyres follow the maker's sheets. The ratios are those of the A6MF1 box;
// the final drive, the torque between its peaks, the suspension and the split
// of the weight are estimates. The plate is made up.
const carens=model('carens',{
  id:'kia-carens',name:'Kia Carens',almanejo:true,trim:'Carens',number:'77',era:'2018',engine:'1,999 cc',power:'150 hp',layout:'FWD',
  registration:'DQK 936',headlights:pair(.655,.858,-1.98),
  rearLights:{stop:[.72,1.07,2.03],tail:[.72,1.07,2.03],reverse:[.6,.975,2.08]},
  finishes:[['gris','Gris claro','#9fa1a3',{metallic:true}],['plata','Plata','#c6c8ca',{metallic:true}],['blanco','Blanco','#ebebe7'],['negro','Negro','#141517',{metallic:true}],['azul','Azul','#1d3558',{metallic:true}],['rojo','Rojo','#7e1219',{metallic:true}]],
  dynamics:{
    suspension:minivan,track:1.526,wheelRadius:.316,tyreWidth:.225,halfWidth:.9025,halfLength:2.2625,
    ratios:[4.4,2.726,1.834,1.392,1,.774],finalDrive:3.51,reverse:3.44,converter:1.9,
    clutchCapacity:280,idle:700,redline:6700,launchRise:1700,shift:{full:6250,part:3300,down:2000,light:1350,spin:2900},
    torque:[[0,80],[1000,140],[2000,172],[3000,184],[4000,192],[4800,194],[5600,183],[6200,watts(150*745.7,6200)],[6700,146],[7100,90]],
    flywheelInertia:.15,wheelInertia:1.05,gearEfficiency:[.87,.88,.89,.89,.9,.88],
    drag:.52,maxSteer:.6,steeringRatio:15.7,brake:9.2,frontStiffness:73000,rearStiffness:66500,asphalt:.94,gravel:.67
  },
  sound:{cylinders:4,exhaustHz:425,warmth:1.0},hood:{eye:[0,1.30,-1.02],tilt:.083},chase:{height:2.12,distance:7.2}
})
// Land Cruiser Prado J150 of five doors, as Toyota sold it in Colombia: 1KD-FTV
// diesel of 2,982 cc with 170 hp at 3,400 rpm and 410 N m from 1,600 to 2,800,
// full-time four-wheel drive, five-speed automatic and 265/65 R17 tyres. The
// ratios are those of Toyota's A750F box. The final drive, the torque outside
// its flat top, the suspension and the split of the weight are estimates.
const prado=model('prado',{
  id:'toyota-prado',name:'Toyota Prado',trim:'Prado 3.0 D',number:'15',era:'2012',engine:'2,982 cc',power:'170 hp',layout:'4×4',
  registration:'RKQ 150',headlights:pair(.66,1.05,-2.0),
  rearLights:{stop:[.78,1.36,2.27],tail:[.78,1.36,2.27],reverse:[.80,1.13,2.27]},
  finishes:[['blanco','Blanco perlado','#ecebe6'],['negro','Negro','#101113',{metallic:true}],['plata','Plata','#a9acaf',{metallic:true}],['beige','Beige','#a3977f',{metallic:true}],['gris','Gris oscuro','#45484c',{metallic:true}],['rojo','Vino tinto','#5a1319',{metallic:true}]],
  dynamics:{
    suspension:landCruiser,track:1.604,wheelRadius:.3918,tyreWidth:.265,halfWidth:.9425,halfLength:2.38,driven:'4x4',
    ratios:[3.52,2.042,1.4,1,.716],finalDrive:3.909,reverse:3.224,converter:2,
    clutchCapacity:560,idle:750,redline:4400,launchRise:1500,shift:{full:3950,part:2500,down:1450,light:1150,spin:2700},
    torque:[[0,150],[800,225],[1200,320],[1600,410],[2800,410],[3100,384],[3400,watts(170*745.7,3400)],[3900,262],[4400,160],[4800,80]],
    flywheelInertia:.29,wheelInertia:2.1,gearEfficiency:[.83,.84,.85,.87,.85],
    drag:.98,maxSteer:.58,steeringRatio:17.8,brake:8.7,brakeBias:.66,frontStiffness:97000,rearStiffness:98000,asphalt:.9,gravel:.71
  },
  sound:{cylinders:4,exhaustHz:240,warmth:1,synth:'toyota1kd',diesel:true},hood:{eye:[0,1.56,-.80],tilt:.09},chase:{height:2.3,distance:7.6}
})
// The Duster that Sofasa built in Envigado from 2012, in its 4x4 Dynamique trim:
// 2.0 F4R, a six-speed box with a short first and a clutch that sends torque to
// the rear wheels when the front ones slip. The body is adapted from the model
// of razor24 (CC BY 4.0). Power is the 138 hp of the launch in Colombia; a later
// test there gives 143. Sizes, kerb mass, tyres and first gear (11/49) follow
// the Colombian press, and torque the same engine in Brazil. The other ratios
// are those published for the TL8 box. The final drive, the torque between its
// peaks, the suspension and the split of the weight are estimates. The plates
// are made up. The white one works in special service, as Juan asked.
const duster=model('duster',{
  id:'renault-duster',name:'Renault Duster',trim:'Duster 4x4',number:'12',era:'2012',engine:'1,998 cc',power:'138 hp',layout:'4×4',
  registration:'RDS 412',headlights:pair(.62,.815,-1.95),
  rearLights:{stop:[.67,1.12,2.0],tail:[.67,1.12,2.0],reverse:[.67,.935,2.03]},
  finishes:[['blanco','Servicio especial','#e9e9e5',{publicService:true,registration:'SZR 412'}],['bronce','Bronce Cayú','#5b3a24',{metallic:true}],['beige','Gris Beige','#8f8a7f',{metallic:true}],['estrella','Gris Estrella','#a6a9ac',{metallic:true}],
    ['negro','Negro Nacarado','#121315',{metallic:true}],['rojo','Rojo Vivo','#a3141a'],['verde','Verde Amazonie','#3b4a3a',{metallic:true}]],
  dynamics:{
    suspension:dusterLegs,track:1.5577,wheelRadius:.33889,tyreWidth:.215,halfWidth:.911,halfLength:2.157,driven:'4x4',mainAxle:'front',onTheMove:true,
    ratios:[4.4545,2.588,1.689,1.171,.872,.674],finalDrive:4.857,reverse:4.476,
    clutchCapacity:270,idle:750,redline:6200,launchRise:2100,shift:{full:6000,part:3300,down:1900,light:1400,spin:3500},
    torque:[[0,70],[1000,140],[2000,174],[3000,188],[3750,193],[4700,187],[5500,watts(138*745.7,5500)],[6200,150],[6600,93]],
    flywheelInertia:.15,wheelInertia:1.25,gearEfficiency:[.86,.86,.86,.86,.86,.85],
    drag:.60,maxSteer:.58,steeringRatio:17,brake:9.0,frontStiffness:72000,rearStiffness:67000,asphalt:.915,gravel:.695
  },
  sound:{cylinders:4,exhaustHz:425,warmth:1.05},hood:{eye:[0,1.34,-.92],tilt:.083},chase:{height:2.12,distance:7.1}
})
// Land Cruiser 78, the long hard-top that Colombia calls La Monjita. The model
// is the one that the authors of Curva Ciega made for their game (CC BY 4.0);
// the front of the cabin is ours. Published for the HZJ78 (auto-data.net and
// Carsales): 1HZ six of 4,164 cc with no turbo, 131 PS at 3,800 rpm, 285 Nm at
// 2,200, five speeds, 2,135 kg and 2.98 m between axles. The ratios, those
// of the R151F gearbox from memory, the final drive, the rest of the torque, the
// suspension and the split of the weight are estimates. The plate is made up.
// Its part-time four-wheel drive stays engaged here.
const lc78=model('lc78',{
  id:'toyota-land-cruiser-78',name:'Toyota Land Cruiser 78',trim:'LC 78 4.2 D',number:'78',era:'2002',engine:'4,164 cc',power:'129 hp',layout:'4×4',
  registration:'BNB 478',headlights:pair(.48,1.01,-2.18),
  rearLights:{stop:[.81,.95,2.58],tail:[.81,.95,2.58],reverse:[.81,.79,2.58]},
  finishes:[['blanco','Blanco','#e9e9e4'],['beige','Beige','#bfae8a'],['arena','Arena','#94826a'],['azul','Azul','#24405f'],['verde','Verde','#33473a'],['vino','Vino tinto','#5b1a1f']],
  dynamics:{
    suspension:troopCarrier,track:1.4278,wheelRadius:.3909,tyreWidth:.215,halfWidth:.878,halfLength:2.60,driven:'4x4',
    ratios:[4.313,2.33,1.436,1,.838],finalDrive:4.3,reverse:4.22,
    clutchCapacity:420,idle:680,redline:4400,launchRise:1300,shift:{full:3950,part:2500,down:1450,light:1200,spin:2700},
    torque:[[0,165],[800,228],[1300,262],[1800,281],[2200,285],[2600,280],[3200,263],[3800,watts(129.2*745.7,3800)],[4200,190],[4500,120],[4900,60]],
    flywheelInertia:.36,wheelInertia:2.5,efficiency:.8,gearEfficiency:[.80,.81,.82,.84,.82],
    drag:1.12,maxSteer:.53,steeringRatio:20.5,brake:8.0,brakeBias:.67,frontStiffness:78000,rearStiffness:80000,asphalt:.855,gravel:.71
  },
  sound:{cylinders:6,exhaustHz:255,warmth:1.15,synth:'toyota1hz',diesel:true},hood:{eye:[0,1.68,-.80],tilt:.10},chase:{height:2.75,distance:8.3}
})
// El Palomo: the white Land Cruiser that Diomedes Díaz, the vallenato singer,
// was given in the eighties so that he would have one with Colombian plates.
// El Carro Colombiano names it an FJ73, and the wheelbase measured on its
// photograph agrees. It had its soft top changed for a cabin in a workshop of
// Valledupar, with wide polished wheels, white bumpers and driving lamps, and
// sits low. 3F six of 3,955 cc: 111 kW at 4,200 rpm as Carsales lists the FJ70
// of 1985, 275 Nm at 3,000 rpm and the ratios of the H55F from the tables at cc.oulu.fi/~thu.
// The year, the plate, the weight, the final drive, the rest of the torque and
// the suspension are estimates.
const palomo=model('palomo',{
  id:'toyota-fj73-palomo',name:'Toyota Land Cruiser FJ73',trim:'FJ73 4.0',number:'73',era:'1986',engine:'3,955 cc',power:'149 hp',layout:'4×4',
  registration:'VAL 073',city:'VALLEDUPAR',headlights:pair(.48,.895,-1.99),
  rearLights:{stop:[.81,.835,1.96],tail:[.81,.835,1.96],reverse:[.81,.675,1.96]},
  finishes:[['blanco','Blanco','#eeeeea']],
  dynamics:{
    suspension:palomoLegs,track:1.428,wheelRadius:.355,tyreWidth:.275,halfWidth:.90,halfLength:2.255,driven:'4x4',
    ratios:[4.843,2.618,1.516,1,.845],finalDrive:3.7,reverse:4.843,
    clutchCapacity:400,idle:650,redline:4600,launchRise:1600,shift:{full:4200,part:2900,down:1600,light:1300,spin:2900},
    torque:[[0,165],[800,232],[1400,255],[2000,267],[2600,273],[3000,275],[3600,265],[4200,watts(149*745.7,4200)],[4600,205],[5000,120],[5300,60]],
    flywheelInertia:.24,wheelInertia:2.2,efficiency:.8,gearEfficiency:[.80,.81,.82,.84,.82],
    drag:1.0,maxSteer:.52,steeringRatio:19,brake:8.4,brakeBias:.68,frontStiffness:72000,rearStiffness:71000,asphalt:.90,gravel:.66
  },
  sound:{cylinders:6,exhaustHz:330,warmth:1.25,synth:'toyota2f'},hood:{eye:[0,1.53,-.61],tilt:.10},chase:{height:2.30,distance:7.4}
})
// Lada Niva 2121, the Russian campero that came to Colombia from 1978 to 1983
// and again from 1991 to 1997, still with its first body. The model, cabin and
// all, is by mckechniegreg6 (CC BY 4.0); tools/carros/niva.py cleans the rust off.
// Published: 1,569 cc, 76 PS at 5,400 rpm, four speeds, full-time four-wheel drive
// with a centre differential, 1,150 kg, 175/80 R16, 130 km/h and 23 s from 0 to
// 100 km/h. The final drive counts the 4.1 of the axles and the 1.2 of the high
// range. The torque between its peaks, the suspension and the split of the
// weight are estimates. The plate is made up.
const niva=model('niva',{
  id:'lada-niva',name:'Lada Niva',trim:'Niva 2121',number:'21',era:'1991',engine:'1,569 cc',power:'75 hp',layout:'4×4',
  registration:'BBC 121',headlights:pair(.57,.70,-1.66),
  rearLights:{stop:[.56,.71,1.87],tail:[.56,.71,1.87],reverse:[.47,.73,1.87]},
  finishes:[['rojo','Rojo','#a3201b'],['blanco','Blanco','#e6e3d8'],['beige','Beige','#c2a878'],['verde','Verde','#3f5a41'],['azul','Azul','#2c5584'],['amarillo','Amarillo','#d49a22']],
  dynamics:{
    suspension:nivaLegs,track:1.4097,wheelRadius:.3433,tyreWidth:.175,halfWidth:.844,halfLength:1.86,driven:'4x4',
    ratios:[3.242,1.989,1.289,1],finalDrive:4.92,reverse:3.34,
    clutchCapacity:175,idle:850,redline:5900,launchRise:2200,
    torque:[[0,48],[1000,88],[1800,109],[2500,117],[3200,120],[4000,115],[4700,107],[5400,watts(75*745.7,5400)],[5900,80],[6300,55]],
    flywheelInertia:.15,wheelInertia:1.4,efficiency:.8,gearEfficiency:[.79,.79,.79,.80],
    drag:.75,maxSteer:.56,steeringRatio:18.5,brake:8.4,brakeBias:.68,frontStiffness:50500,rearStiffness:50000,asphalt:.875,gravel:.715
  },
  sound:{cylinders:4,exhaustHz:410,warmth:1.14},hood:{eye:[0,1.30,-.62],tilt:.09},chase:{height:2.08,distance:6.6}
})
// Corolla Cross Hybrid from Sorocaba, Brazil, in the SE-G trim that Colombia got
// in 2021: 1.8 Atkinson engine, two electric machines and a planetary gear in
// place of a gearbox. Published here: 126 hp in all, 97 of them from petrol,
// 142 N m, 36 litres, 225/50 R18, and 11.9 s from 0 to 100 km/h measured in
// Bogotá. `hybrid` is set to give that time and the top speed of the tests.
// The pull at the wheels, the split of the weight, the suspension and how the
// battery works are estimates. The plate is made up.
const corollacross=model('corollacross',{
  id:'toyota-corolla-cross',name:'Toyota Corolla Cross',trim:'Corolla Cross Híbrida',number:'36',era:'2021',engine:'1,798 cc',power:'126 hp',layout:'FWD',
  registration:'JWS 408',headlights:pair(.66,.87,-1.95),
  rearLights:{stop:[.72,1.0,1.99],tail:[.72,1.0,1.99],reverse:[.55,.98,2.06]},
  finishes:[['vainilla','Blanco vainilla','#efe9d8'],['plata','Plata','#b9bcbf',{metallic:true}],['gris','Gris','#5a5d61',{metallic:true}],['negro','Negro','#141517',{metallic:true}],['azul','Azul','#1c3a63',{metallic:true}],['rojo','Rojo','#8c1219',{metallic:true}]],
  dynamics:{
    suspension:tallHatch,track:1.561,wheelRadius:.3475,tyreWidth:.225,halfWidth:.9125,halfLength:2.23,
    ratios:[3.53],finalDrive:2.834,reverse:3.53,
    clutchCapacity:175,idle:1050,redline:5600,launchRise:900,
    hybrid:{torque:176,power:94,top:14300,engine:72,battery:30,rev:5200,ev:42},
    torque:[[0,60],[1000,112],[2000,132],[3000,140],[3600,142],[4400,138],[5200,watts(97*745.7,5200)],[5600,112],[6000,60]],
    flywheelInertia:.03,wheelInertia:1.2,efficiency:.92,
    drag:.5,maxSteer:.6,steeringRatio:13.9,brake:9.3,frontStiffness:78000,rearStiffness:71000,asphalt:.95,gravel:.675
  },
  sound:{cylinders:4,exhaustHz:400,warmth:.96},hood:{eye:[0,1.32,-.98],tilt:.083},chase:{height:2.08,distance:7.1}
})
// The buseta that everybody in Bogotá rode in the eighties and nineties: a body
// built over a Chevrolet truck chassis, with the driver on top of the front
// axle. Colmotores put the 5.7 V8 of 175 hp in its Chevrolet trucks of the
// eighties, and the P30 for busetas came from the same plant. The torque curve,
// the SM465 box with its low first, the final drive and the weights are estimates.
// La Porcelana runs the 4HF1 diesel of the NPR with its five-speed box, tuned
// with a turbo and more fuel. Nobody has published its figures: 175 hp keeps it
// level with the V8 of the other version, and the rest are estimates.
const tunedNPR={
  engine:'4,334 cc turbo',power:'175 hp',
  dynamics:{
    ratios:[5.016,2.672,1.585,1,.77],finalDrive:4.875,reverse:4.783,
    idle:650,redline:3500,launchRise:950,
    torque:[[0,175],[700,268],[1200,410],[1600,515],[2000,528],[2400,502],[2900,436],[3200,watts(175*745.7,3200)],[3450,285],[3750,95]],
    flywheelInertia:.80,gearEfficiency:[.88,.88,.87,.9,.87],clutchCapacity:680,
    shift:{full:3150,part:2350,down:1330,light:1080},
    // 150 N m at the rated speed: some 4.3 bar of back pressure on 4.3 litres.
    exhaustBrake:{torque:150,rated:3200,low:1850,high:3150}
  },
  sound:{cylinders:4,exhaustHz:300,warmth:1.36,synth:'isuzu4hf1t',diesel:true,airBrakes:true}
}
const buseta=model('buseta',{
  id:'chevrolet-buseta',name:'Chevrolet Buseta',trim:'Buseta',number:'2304',era:'1985',engine:'5,733 cc',power:'175 hp',layout:'RWD',
  registration:'SNC 355',headlights:[-.79,-.59,.59,.79].map(x=>[x,1,-2.72]),
  rearLights:{stop:[.7,1.3,4.13],tail:[.7,1.0,4.13],reverse:[.62,1.0,4.13]},
  finishes:[['universo','Promotora Universo','#0f4a3a',{metallic:true,publicService:true}],
    ['porcelana','La Porcelana','#141d47',{model3d:'busetaporcelana',metallic:true,number:'350',registration:'DBH 482',city:'STFE DE BOGOTA',rearLights:{stop:[.76,1.26,4.14],tail:[.76,1.26,4.14],reverse:[.76,.62,4.2]},swap:tunedNPR}]],
  dynamics:{
    suspension:omnibus,track:1.74,wheelRadius:.39,tyreWidth:.215,halfWidth:1.06,halfLength:3.47,driven:'rear',
    ratios:[6.55,3.58,1.7,1],finalDrive:4.56,reverse:6.09,
    idle:680,redline:4500,launchRise:1150,
    torque:[[0,205],[700,306],[1200,350],[1800,370],[2400,373],[3000,357],[3500,335],[4000,watts(175*745.7,4000)],[4500,245],[4900,120]],
    flywheelInertia:.42,wheelInertia:5.2,gearEfficiency:[.84,.86,.87,.92],clutchCapacity:560,
    shift:{full:4000,part:2600,down:1000,light:900,spin:2400},
    drag:2.15,maxSteer:.64,steeringRatio:23,brake:7.5,brakeBias:.6,frontStiffness:145000,rearStiffness:240000,asphalt:.81,gravel:.6
  },
  sound:{cylinders:8,exhaustHz:290,warmth:1.36,synth:'sbc350',airBrakes:1.45},hood:{eye:[0,1.9,-2.8],tilt:.12},chase:{height:3.6,distance:11.2}
})
// The same bus on the chassis that Chrysler Colmotores sold: a Dodge P300 with
// the cross in its grille. The 318 V8 and its 150 hp are taken from the Dart of
// the same plant. The torque in truck trim, the NP435 box, the final drive and
// the weights are estimates.
const p300=model('p300',{
  shape:'busetap300',
  id:'dodge-p300',name:'Dodge P300',trim:'Buseta',number:'318',era:'1978',engine:'5,211 cc',power:'150 hp',layout:'RWD',
  registration:'SBD 318',headlights:[-.79,-.59,.59,.79].map(x=>[x,1,-2.72]),
  rearLights:{stop:[.7,1.08,4.13],tail:[.7,1.08,4.13],reverse:[.35,1.05,4.13]},
  finishes:[['universal','Universal de Trans.','#f2c313',{publicService:true,cabin:'#3a0b0e'}],
    ['pajaro','Colcar “Pájaro Azul”','#eeece4',{model3d:'busetapajaro',publicService:true,cabin:'#3a0b0e',number:'300',registration:'SFA 300'}],
    ['connalmicros','Connalmicros','#4c8c60',{model3d:'busetaplana',publicService:true,cabin:'#242322',number:'33',registration:'SDK 279'}]],
  dynamics:{
    suspension:omnibus,track:1.74,wheelRadius:.39,tyreWidth:.215,halfWidth:1.06,halfLength:3.47,driven:'rear',
    ratios:[6.68,3.34,1.66,1],finalDrive:4.88,reverse:8.26,
    idle:680,redline:4500,launchRise:1150,
    torque:[[0,180],[700,272],[1200,314],[1800,336],[2400,338],[3000,322],[3500,298],[4000,watts(150*745.7,4000)],[4500,208],[4900,104]],
    flywheelInertia:.38,wheelInertia:5.2,gearEfficiency:[.84,.86,.87,.92],clutchCapacity:520,
    shift:{full:4000,part:2600,down:1000,light:900,spin:2400},
    drag:2.15,maxSteer:.64,steeringRatio:23,brake:7.5,brakeBias:.6,frontStiffness:145000,rearStiffness:240000,asphalt:.81,gravel:.6
  },
  sound:{cylinders:8,exhaustHz:300,warmth:1.36,synth:'la318',airBrakes:1.45},hood:{eye:[0,1.9,-2.8],tilt:.12},chase:{height:3.6,distance:11.2}
})
// Dump truck of 1981, in homage to Toreto. Colmotores put the C-70 together
// from late 1980. This one has had its petrol V8 changed for a Detroit Diesel
// 8.2, the "Fuel Pincher", in its turbo version: 205 hp at 3,000 rpm and 430
// lb-ft at 1,700 by its published figures. The rest of the curve, the
// five-speed box, the axle, the weights and the springs are estimates.
const volqueta=model('volqueta',{
  id:'chevrolet-c70',name:'Chevrolet C70',trim:'Volqueta',number:'70',era:'1981',engine:'8,200 cc',power:'205 hp',layout:'RWD',
  registration:'SGA 481',headlights:pair(.584,1.31,-2.42),
  rearLights:{stop:[.79,.878,2.78],tail:[.79,.878,2.78],reverse:[.455,.878,2.78]},
  finishes:[['blanco','Blanco','#eceae4','#b3141a'],['azul','Azul','#1f4a86'],['rojo','Rojo','#a3161c'],['verde','Verde','#23603f'],['amarillo','Amarillo','#e3ab17','#17181a']].map(([id,name,colour,letters])=>[id,name,colour,{publicService:true,letters}]),
  dynamics:{
    suspension:tipper,track:1.93,wheelRadius:.505,tyreWidth:.27,halfWidth:1.165,halfLength:2.77,driven:'rear',
    ratios:[6,3.5,2.15,1.46,1],finalDrive:5.29,reverse:5.9,
    idle:700,redline:3150,launchRise:750,
    torque:[[0,240],[700,380],[1000,475],[1300,548],[1700,583],[2100,572],[2500,540],[3000,watts(205*745.7,3000)],[3150,330],[3300,120],[3600,0]],
    flywheelInertia:.95,wheelInertia:13,gearEfficiency:[.84,.85,.86,.87,.91],clutchCapacity:800,
    shift:{full:2880,part:2150,down:1330,light:1020,spin:2100},
    // The same back pressure as in La Porcelana, on 8.2 litres.
    exhaustBrake:{torque:285,rated:3000,low:1700,high:2900},
    drag:2.6,maxSteer:.62,steeringRatio:24,brake:7,brakeBias:.56,frontStiffness:215000,rearStiffness:270000,asphalt:.78,gravel:.66
  },
  sound:{cylinders:8,exhaustHz:270,warmth:1.38,synth:'detroit82',diesel:true,airBrakes:2},hood:{eye:[0,1.98,-1.55],tilt:.12},chase:{height:3.5,distance:10.8}
})
// International DuraStar 4300 with the body of the trucks that bring soft drinks to the
// shops. The brand on it, Gasimba, does not exist. MaxxForce DT of 7.6 litres,
// 210 hp at 2,300 rpm and 520 lb-ft at 1,400, a six-speed Eaton Fuller box and the
// 4.63 axle are in the maker's sheet. Its ratios are those of the FS-6406N in
// Eaton's own catalogue, reverse included. The curve between those points, the
// weights and the suspension are estimates.
const gasimba=model('gasimba',{
  id:'international-4300-gasimba',name:'International DuraStar 4300',trim:'4300',number:'4300',era:'2010',engine:'7,636 cc',power:'210 hp',layout:'RWD',
  registration:'SZK 430',headlights:pair(.8,1.06,-3.50),
  rearLights:{stop:[1.0,1.19,4.46],tail:[1.0,1.19,4.46],reverse:[.91,1.075,4.46]},
  finishes:[['azul','Azul Gasimba','#17409f',{publicService:true}]],
  dynamics:{
    suspension:delivery,track:2.04,wheelRadius:.515,tyreWidth:.279,halfWidth:1.24,halfLength:4.30,driven:'rear',
    ratios:[8.84,5.39,3.34,2.17,1.45,1],finalDrive:4.63,reverse:8.46,
    idle:700,redline:2700,launchRise:700,
    torque:[[0,330],[700,500],[1000,628],[1400,705],[1800,692],[2300,watts(210*745.7,2300)],[2600,480],[2800,190]],
    flywheelInertia:2.1,wheelInertia:19,gearEfficiency:[.86,.87,.88,.88,.89,.93],clutchCapacity:980,
    shift:{full:2380,part:1850,down:1080,light:900},
    exhaustBrake:{torque:265,rated:2300,low:1500,high:2350},
    drag:3.6,maxSteer:.66,steeringRatio:22,brake:7,brakeBias:.5,frontStiffness:330000,rearStiffness:420000,asphalt:.76,gravel:.58
  },
  sound:{cylinders:6,exhaustHz:260,warmth:1.42,synth:'dt466',diesel:true,airBrakes:2,airServo:'servo'},hood:{eye:[0,2.02,-2.80],tilt:.12},chase:{height:4.1,distance:13.6},cabView:[.42,.12,.21]
})
// Second Sprinter (906) with windows all round, as the vans that carry tourists,
// schools and offices about Bogotá. The body is adapted from the model of
// kuwalol93 (CC BY 4.0). The OM646 of 2.15 litres with 150 hp and 330 Nm, its
// length, axles and tyres are in the maker's sheets. The
// gears, the final drive, the torque between its points, the weight with seats, the suspension and the plate are estimates or
// made up.
const sprinter=model('sprinter',{
  id:'mercedes-sprinter',name:'Mercedes-Benz Sprinter',trim:'Sprinter',number:'315',era:'2008',engine:'2,148 cc',power:'150 hp',layout:'RWD',
  registration:'SMB 906',headlights:pair(.68,.98,-2.55),
  rearLights:{stop:[.87,1.12,3.0],tail:[.87,1.12,3.0],reverse:[.87,.98,3.0]},
  finishes:[['intermunicipal','Intermunicipal','#e9e9e4',{edition:'intermunicipal',publicService:true}],['blanca','Blanco Ártico','#e9e9e4'],['plata','Plata Brillante','#b4b7ba',{metallic:true}],['grafito','Gris Grafito','#3a3d41',{metallic:true}],['azul','Azul Vanda','#1f3a66'],['roja','Rojo','#8f1518']],
  dynamics:{
    suspension:van,track:1.71,wheelRadius:.352,tyreWidth:.235,halfWidth:.9965,halfLength:2.955,driven:'rear',
    ratios:[5.076,2.61,1.518,1,.791,.675],finalDrive:3.923,reverse:4.722,
    idle:750,redline:4400,launchRise:1050,
    torque:[[0,110],[800,175],[1000,238],[1200,330],[2400,330],[3000,308],[3800,watts(110000,3800)],[4200,214],[4700,90]],
    flywheelInertia:.30,wheelInertia:2.1,gearEfficiency:[.86,.88,.89,.91,.89,.88],clutchCapacity:430,
    shift:{full:4000,part:2500,down:1300,light:1150,spin:2600},
    drag:1.0,maxSteer:.62,steeringRatio:17.5,brake:8.7,brakeBias:.62,frontStiffness:112000,rearStiffness:116000,asphalt:.84,gravel:.64
  },
  sound:{cylinders:4,exhaustHz:330,warmth:1.18,synth:'om646',diesel:true},hood:{eye:[0,1.66,-2.10],tilt:.10},chase:{height:3.45,distance:10.3},cabView:[.40,.13,.30]
})
// The blue bus of the SITP, Bogotá's public transport since 2012, with the body
// of the ones on the Chevrolet NQR. Displacement, 153 hp at 2,600 rpm, 419 N m
// at 1,600, the six gears with their reverse, the 5.125 axle, the wheelbase,
// the tyres and the full air brakes are in the maker's sheet for the busetón.
// The curve between those points, the weight of the body, its size and the
// suspension are estimates. The fleet number, the route and the plate are invented.
const sitp=model('sitp',{
  id:'chevrolet-nqr-sitp',name:'Chevrolet Busetón SITP',trim:'Busetón',number:'Z92-2012',era:'2013',engine:'5,193 cc turbo',power:'153 hp',layout:'RWD',
  registration:'WEX 920',headlights:pair(.861,1.075,-3.46),
  rearLights:{stop:[1.035,1.255,4.49],tail:[1.035,1.255,4.49],reverse:[.525,.96,4.57]},
  finishes:[['azul','Azul SITP','#1358bd',{publicService:true}]],
  dynamics:{
    suspension:midibus,track:1.91,wheelRadius:.384,tyreWidth:.215,halfWidth:1.15,halfLength:4.12,driven:'rear',
    ratios:[5.979,3.434,1.862,1.297,1,.759],finalDrive:5.125,reverse:5.701,
    idle:650,redline:3000,launchRise:800,
    torque:[[0,190],[700,285],[1000,352],[1300,404],[1600,419],[2100,420],[2600,watts(153*745.7,2600)],[2850,318],[3050,120],[3400,0]],
    flywheelInertia:1.05,wheelInertia:6,gearEfficiency:[.86,.87,.88,.89,.92,.90],clutchCapacity:640,
    shift:{full:2650,part:2000,down:1180,light:980,spin:2100},
    drag:3.0,maxSteer:.70,steeringRatio:22,brake:7.4,brakeBias:.56,frontStiffness:215000,rearStiffness:345000,asphalt:.79,gravel:.58
  },
  sound:{cylinders:4,exhaustHz:280,warmth:1.38,synth:'isuzu4hk1',diesel:true,airBrakes:1.45},hood:{eye:[0,1.95,-3.62],tilt:.12},chase:{height:4.0,distance:13.2}
})
// The short hybrid of TransMilenio that works the Carrera Séptima, on the Volvo
// B215RH. From the sheet of the chassis: 4.76 litres, 215 hp and 800 N m from
// diesel, 160 hp and 800 N m from the electric motor on the same shaft, the
// I-Shift with a first gear of 14.94 and a last one of 1, the 4.63 axle, the
// wheelbase, the tyres and the discs. An empty bus never needs the twelve gears:
// here it uses every second one from the fifth, and the last.
// The electric motor sets off alone and the diesel joins it at 20 km/h, as Volvo
// tells of these buses. The curve is that of both together. It, the weight, the
// body and the suspension are estimates. The rest is made up.
const hibrido=model('hibrido',{
  id:'volvo-b215rh-hibrido',name:'Volvo Híbrido Séptima',trim:'B215RH',number:'H092',era:'2014',engine:'4,764 cc + 120 kW',power:'215 + 160 hp',layout:'RWD',
  registration:'WGK 092',headlights:pair(.90,1.0,-5.42),
  rearLights:{stop:[1.125,1.055,6.42],tail:[1.125,1.055,6.42],reverse:[.86,.655,6.47]},
  finishes:[['rojo','Rojo y verde','#c3121b',{publicService:true}]],
  dynamics:{
    suspension:airbus,track:2.15,wheelRadius:.505,tyreWidth:.295,halfWidth:1.29,halfLength:6.10,driven:'rear',
    ratios:[5.54,3.44,2.08,1.27,1],finalDrive:4.63,reverse:11.73,converter:1.05,
    idle:600,redline:2500,launchRise:500,electricStart:{torque:800,power:120,upTo:20},
    torque:[[0,800],[600,820],[900,1080],[1200,1220],[1700,1220],[2200,watts(281000,2200)],[2400,860],[2550,300],[2800,0]],
    flywheelInertia:1.7,wheelInertia:16,gearEfficiency:[.88,.89,.90,.91,.93],clutchCapacity:1700,
    shift:{full:2250,part:1550,down:950,light:820,spin:1700},
    drag:4.6,maxSteer:.62,reach:1.35,steeringRatio:22,brake:7.4,brakeBias:.46,frontStiffness:430000,rearStiffness:780000,asphalt:.79,gravel:.58
  },
  sound:{cylinders:4,exhaustHz:300,warmth:1.30,synth:'d5f',diesel:true,airBrakes:1.7},hood:{eye:[0,2.05,-5.68],tilt:.12},chase:{height:4.9,distance:18.2}
})
export const bogota=[logan,spark,aveo,monza,fiat,fj40,r18,leone,mx5,sprint,mazda323,sentra,sentraCoupe,r9,w123,bmw2002,twingo,picanto,picantogt,march,swift,corsa,mazda323f,dart,dartse,fiat750z,escarabajo,captiva,carens,duster,hilux,prado,lc78,palomo,niva,corollacross,npr,buseta,p300,volqueta,sprinter,gasimba,sitp,hibrido]
