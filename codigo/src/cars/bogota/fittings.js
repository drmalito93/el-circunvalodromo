import * as T from 'three'
import {bmwCabin,swiftCabin,corsaCabin} from './interior.js'
import {furnishW123,w123Clocks} from './w123.js'
import {sprintCloth} from './sprint.js'
import {mazdaCloth,mazdaDials} from './mazda323.js'
import {sentraCloth,sentraDials,penixGauges,milesDials,coupeCloth} from './sentra.js'
import {penixTurbo} from './turbos.js'
import {r9Cloth,r9Dials} from './renault9.js'
import {aveoCabin,aveoDials} from './aveoCabin.js'
import {aveoBowtie,aveoGrille} from './aveoGrille.js'
import {fiat750zCabin,fiat750zClock,fiat750zDial,fiat750zFace} from './fiat750z.js'
import {beetleCabin,beetleClock,beetleDial,beetleFace} from './escarabajo.js'
import {picantoDials,picantoGT,picantoTaxi} from './picanto.js'
import {dartCabin,dartDials} from './dart.js'
import {camabajaCabin,equip,twin} from './camabaja.js'
import {volquetaCabin,volquetaEquip,volquetaTwin} from './volqueta.js'
import {busetaCabin,busetaDials,busetaEquip,busetaTwin} from './buseta.js'
import {hybridDials,sitpCabin,sitpDials,sitpEquip} from './sitp.js'
import {hybridCabin} from './hibrido.js'
import {clusterShape,gasimbaCabin,gasimbaDials,gasimbaEquip,gasimbaTwin} from './gasimba.js'
import {carensCabin,carensDials} from './carens.js'
import {hiluxCabin,hiluxDials} from './hilux.js'
import {pradoCabin,pradoDials,pradoFront} from './prado.js'
import {nivaCabin,nivaClocks,nivaDials,nivaShape} from './niva.js'
import {lc78Brake,lc78Cabin,lc78Dials,lc78Knob,lc78Wheel} from './lc78.js'
import {palomoBrake,palomoCabin,palomoDials,palomoKnob,palomoWheel} from './palomo.js'
import {dusterCabin,dusterDials} from './duster.js'
import {crossCabin,crossDials,powerSweep} from './corollacross.js'
import {marchCabin} from './march.js'
import {sprinterCabin,sprinterDials} from './sprinter.js'
import {captivaCabin,captivaDials} from './captiva.js'
import {group,mesh,block,batch,tube,canvasMap} from '../dacia1300/cabParts.js'

// A pair of white fangs under the upper lip of the mouth, a common joke on the
// first MX-5. Each is a round horn that narrows and curls back to its point.
function fangs(o,material,[x,y,z],length){
  const rings=14,sides=16,points=[],faces=[]
  for(let i=0;i<=rings;i++){
    const t=i/rings,r=(1-t**1.35)**.8
    for(let k=0;k<sides;k++){
      const a=k/sides*2*Math.PI
      points.push(Math.cos(a)*r*.029-.012*t*t,-length*t,Math.sin(a)*r*.017+.014*t*t)
    }
  }
  for(let i=0;i<rings;i++)for(let k=0;k<sides;k++){
    const a=i*sides+k,b=i*sides+(k+1)%sides
    faces.push(a,b,a+sides,b,b+sides,a+sides)
  }
  for(const side of [-1,1]){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(points.map((v,i)=>i%3?v:v*side),3))
    g.setIndex(side<0?faces.flatMap((v,i)=>i%3?[]:[v,faces[i+2],faces[i+1]]):faces)
    g.computeVertexNormals()
    const fang=new T.Mesh(g,material)
    fang.name='colmillo'
    fang.position.set(side*x,y,z)
    fang.castShadow=true
    o.add(fang)
  }
}

// The one clock of the Dart fills the middle of the panel.
const DART={at:[-.377,.8635,-.663],width:.194,height:.097,tilt:-.2,top:200,sweep:.6,face:dartDials,dials:[null,[0,-.008,.034]]}

// All the busetas share the front and the cabin.
const BUSETA={
  wheel:{at:[-.5,1.605,-2.12],tilt:-.95,style:'squarebody'},eye:[0,0,0],
  screen:{low:[1.49,-2.71,.95],high:[2.20,-2.56,.93]},
  dials:{at:[-.5,1.550,-2.335],width:.54,height:.15,tilt:-.30,top:160,sweep:.68,face:busetaDials,dials:[null,[.045,-.002,.058]]},
  centre:[0,2.10,-2.42],glass:[-1.235,1.89,-2.59,1.35,3.2,.18],mirror:[-1.24,1.89,-2.62],knob:[-.15,1.36,-1.70],stick:[-.15,.90,-1.53],throw:.36,
  furnish:busetaCabin,equip:busetaEquip,twin:busetaTwin,
  trinkets:{dog:{at:[.06,1.60,-2.44],size:1.7},mirror:{at:[0,2.10,-2.42]},rosary:{at:[.045,2.065,-2.425]}},
  ride:.85,places:{front:[0,.665,-2.838],rear:[0,1.10,4.13]}
}
// The Dodge P300 has the same body on another chassis, with the clock and the
// wheel of the Dart before the driver.
const P300={
  wheel:{at:[-.5,1.605,-2.12],tilt:-.95,style:'dart'},lining:0xcfc6b2,badges:[],
  dials:{...DART,at:[-.49,1.585,-2.345],tilt:-.26,top:160},
  places:{front:[0,.615,-2.850],rear:[0,.625,4.20]}
}
// Some of the owners hung dice beside the rosary.
const DICE={trinkets:{...BUSETA.trinkets,dice:{at:[-.045,2.065,-2.410]}}}
// Hard points of each car, in metres about the middle of the wheelbase, nose
// at -Z. Measured on the packed models. The windscreen is given as [height, z,
// half width] at its lower and upper edge on the centre line. Glass is the
// driver's door mirror and centre the face of the one on the roof. Trinkets are
// the owner's own, from adornos.js.
// The Sentra B13. Both bodies share the cabin.
const SENTRA={
  handbrake:[0,.492,-.03],wheel:{at:[-.35,.828,-.35],tilt:-.42},eye:[0,0,0],
  screen:{low:[.999,-.86,.675],high:[1.327,-.224,.54]},
  dials:{at:[-.35,.902,-.501],width:.31,height:.128,tilt:-.21,top:220,face:sentraDials,dials:[[.092,-.003,.050],[-.092,-.003,.050]]},
  centre:[0,1.251,-.211],glass:[-.85,.973,-.452,1.18,1.22,.3],mirror:[-.867,.975,-.457],knob:[0,.61,-.217],
  lining:0x24262b,furnish:sentraCloth,ride:.475,places:{front:[0,.41,-2.092],rear:[0,.715,2.161]}
}
export const fittings={
  logan:{
    wheel:{at:[-.395,.994,-.478],tilt:-.379,style:'logan'},eye:[0,-.02,0],
    screen:{low:[.992,-1.081,.71],high:[1.413,-.413,.62]},
    dials:{at:[-.395,1.035,-.652],width:.225,tilt:-.12,top:220},
    centre:[0,1.329,-.437],glass:[-.864,1.018,-.648,1.2,1.5,.27],knob:[-.01,.745,-.46],
    ride:.5,places:{front:[0,.5,-2.118],rear:[0,.463,2.119,-.12]}
  },
  spark:{
    wheel:{at:[-.348,.828,-.493],tilt:-.36,style:'spark'},eye:[0,-.03,-.03],
    screen:{low:[.994,-1.075,.571],high:[1.353,-.43,.484]},
    dials:{at:[-.348,.9,-.712],width:.215,tilt:-.1,top:180},
    centre:[0,1.287,-.334],glass:[-.77,.985,-.448,1.1,1.35,.28],knob:[0,.6,-.5],
    badges:[{width:.12,at:[0,.655,-1.703,-.72]},{width:.09,at:[0,.957,1.574,-.35]},{text:'SPARK',width:.15,at:[.37,.9,1.582,-.1,.05],colour:'#8b9095'}],
    ride:.47,places:{front:[0,.475,-1.835],rear:[0,.82,1.59,-.27]}
  },
  aveo:{
    handbrake:[0,.505,.04],wheel:{at:[-.411,.972,-.577],tilt:-.5,style:'aveo'},eye:[0,-.02,0],
    screen:{low:[1.013,-1.101,.66],high:[1.42,-.395,.51]},
    dials:{at:[-.411,1.024,-.716],width:.272,height:.112,tilt:-.1,top:220,face:aveoDials,dials:[[-.066,0,.046],[.066,0,.046]]},
    centre:[0,1.342,-.442],glass:[-.82,1.06,-.532,1.45,1.75,.23],lever:[0,.66,-.42],
    floor:[[.3,1.2],[.29,-.6],[.42,-.95],[.8,-1]],furnish:(groups,make)=>{aveoCabin(groups);aveoGrille(groups,make)},badges:[aveoBowtie,{width:.11,at:[0,.95,1.653]},{text:'AVEO',width:.13,at:[.4,.95,1.639,0,.1]}],
    signals:true,ride:.5,places:{front:[0,.5,-2.134],rear:[0,.79,1.648,-.25]}
  },
  monza:{
    handbrake:[.014,.536,.035],wheel:{at:[-.36,.8,-.32],tilt:-.42,style:'monza'},eye:[0,-.02,-.02],
    screen:{low:[.897,-.818,.68],high:[1.248,-.297,.545]},
    dials:{at:[-.36,.832,-.47],width:.225,tilt:-.14,top:200},
    centre:[0,1.165,-.31],glass:[-.8,.842,-.475,1.3,1.35,.2],lever:[0,.56,-.16],
    floor:[[.24,1.2],[.23,-.45],[.36,-.8],[.8,-.84]],floorHalf:.75,
    furnish:monzaCabin,badges:[{text:'MONZA',colour:'#23262b',width:.17,at:[-.5,.79,2.17]},{text:'2.0',colour:'#23262b',width:.075,height:.03,at:[-.62,.745,2.172]},{text:'CHEVROLET',colour:'#23262b',width:.21,height:.024,at:[.53,.79,2.17]}],
    ride:.46,places:{front:[0,.42,-2.11],rear:[0,.62,2.194]}
  },
  npr:{
    handbrake:[0,1.496,-2.55],wheel:{at:[-.46,1.795,-2.778],tilt:-1},eye:[0,0,0],
    screen:{low:[1.57,-3.44,.955],high:[2.39,-2.965,.90]},
    dials:{at:[-.5415,1.7426,-3.008],width:.32,tilt:-.19,top:160,sweep:.61,bare:true,dials:[null,[0,0,.072]]},
    centre:[0,2.27,-2.93],glass:[-1.205,1.90,-3.44,1.55,3.1,.12],mirror:[-1.21,1.9,-3.4],knob:[0,1.64,-2.776],stick:[0,1.425,-2.776],
    lining:0x8f8c84,furnish:camabajaCabin,equip,twin,
    trinkets:{pine:{at:[0,2.23,-2.93]},dancer:{at:[.13,1.66,-3.07]},mirror:{at:[0,2.27,-2.93]}},
    badges:[{width:.25,colour:0xc9ccd0,at:[0,1.048,-3.503]},{text:'CHEVROLET',colour:'#2a2d31',width:.40,height:.045,at:[-.62,1.235,-3.495]},{text:'NPR',colour:'#2a2d31',width:.15,height:.045,at:[.72,1.235,-3.49]}],
    ride:.9,places:{front:[0,.575,-3.518],rear:[0,.70,3.995]}
  },
  buseta:{...BUSETA,...DICE,lining:0xbdb59c,badges:[{width:.19,at:[0,1.0,-2.790]}]},
  // La Porcelana: the Chevrolet cabin under the low roof.
  busetaporcelana:{...BUSETA,lining:0xd6d3c8,glass:[-1.235,1.80,-2.59,1.35,4.2,.18],mirror:[-1.24,1.80,-2.62],badges:[],places:{front:[0,.665,-2.872],rear:[-.42,.935,4.17]}},
  busetap300:{...BUSETA,...P300,...DICE},busetapajaro:{...BUSETA,...P300},
  busetaplana:{...BUSETA,...P300,lining:0xc9c4b0},
  gasimba:{
    wheel:{at:[-.5,1.690,-1.83],tilt:-1,style:'durastar'},crew:[.05,0],eye:[0,0,0],
    screen:{low:[1.725,-2.40,.90],high:[2.32,-2.14,.86]},
    dials:{at:[-.5,1.702,-2.012],width:.472,height:.190,shape:()=>clusterShape(.472,.190),tilt:-.30,top:140,sweep:.75,revs:3000,face:gasimbaDials,dials:[[-.0583,.0147,.0465],[.0583,.0147,.0465]]},
    centre:[0,2.17,-2.07],glass:[-1.286,2.04,-2.001,1.32,4.6,.16],mirror:[-1.33,2.04,-2.06],knob:[-.14,1.60,-1.76],stick:[-.12,1.02,-1.90],throw:.36,
    lining:0x8a8984,furnish:gasimbaCabin,equip:gasimbaEquip,twin:gasimbaTwin,
    ride:1,places:{front:[0,.495,-3.790],rear:[-.80,1.44,4.452]}
  },
  sitp:{
    wheel:{at:[-.5,1.685,-2.94],tilt:-.95,style:'nqr'},eye:[0,0,0],
    screen:{low:[1.44,-3.505,1.0],high:[2.62,-3.10,.96]},
    dials:{at:[-.5,1.650,-3.150],width:.45,height:.17,tilt:-.30,top:140,sweep:.70,revs:3500,face:sitpDials,dials:[[-.130,-.002,.066],[.130,-.002,.066]]},
    centre:[0,2.33,-2.94],glass:[-1.327,2.075,-3.449,1.52,4.55,.25],mirror:[-1.34,2.05,-3.50],knob:[-.15,1.44,-2.52],stick:[-.15,.98,-2.35],throw:.36,
    lining:0xc9ccce,furnish:sitpCabin,equip:sitpEquip,twin:busetaTwin,badges:[],
    ride:.95,places:{front:[0,.60,-3.640],rear:[0,.99,4.575]}
  },
  hibrido:{
    wheel:{at:[-.55,1.685,-4.99],tilt:-.95,style:'volvobus'},eye:[0,0,0],
    screen:{low:[1.48,-5.60,1.08],high:[2.88,-5.18,1.04]},
    dials:{at:[-.55,1.650,-5.200],width:.45,height:.17,tilt:-.30,top:120,sweep:.70,revs:3000,face:hybridDials,dials:[[-.130,-.002,.066],[.130,-.002,.066]]},
    centre:[0,2.45,-4.99],glass:[-1.460,2.155,-5.565,1.55,5.95,.25],mirror:[-1.46,2.13,-5.61],knob:[-.165,1.44,-4.57],stick:[-.165,.98,-4.40],throw:.36,
    lining:0xd2d4d6,furnish:hybridCabin,equip:sitpEquip,twin:busetaTwin,badges:[],
    ride:.95,places:{front:[0,.70,-5.665],rear:[0,1.015,6.475]}
  },
  sprinter:{
    wheel:{at:[-.47,1.42,-1.21],tilt:-.60,style:'sprinter'},eye:[0,0,0],
    screen:{low:[1.49,-1.985,.83],high:[2.165,-1.335,.765]},
    dials:{at:[-.47,1.402,-1.468],width:.346,height:.142,corner:.022,tilt:-.24,top:180,sweep:.70,revs:5000,face:sprinterDials,dials:[[.067,-.004,.050],[-.067,-.004,.050]]},
    centre:[0,1.965,-1.27],glass:[-1.057,1.572,-1.420,1.20,4.35,.20],mirror:[-1.08,1.572,-1.46],knob:[-.045,1.315,-1.155],stick:[-.03,1.165,-1.235],throw:.8,
    lining:0xa9a9a5,furnish:sprinterCabin,
    ride:.66,places:{front:[0,.455,-2.842],rear:[0,.895,3.052]}
  },
  volqueta:{
    wheel:{at:[-.475,1.605,-.78],tilt:-.95,style:'squarebody'},eye:[0,0,0],
    screen:{low:[1.715,-1.32,.86],high:[2.205,-.935,.70]},
    dials:{at:[-.460,1.550,-.995],width:.497,height:.1425,tilt:-.30,top:160,sweep:.68,face:busetaDials,dials:[null,[.045,-.002,.055]]},
    centre:[0,2.16,-.80],glass:[-1.283,1.890,-1.116,1.05,4.6,.05],mirror:[-1.29,1.900,-1.13],knob:[-.10,1.40,-.55],stick:[-.04,.90,-.81],throw:.36,
    lining:0xb3ab98,furnish:volquetaCabin,equip:volquetaEquip,twin:volquetaTwin,
    trinkets:{mirror:{at:[0,2.16,-.80],stalk:.10},dice:{at:[0,2.115,-.775]}},
    badges:[{width:.24,at:[0,1.31,-2.438]}],
    ride:.95,places:{front:[0,.7275,-2.562],rear:[0,.878,2.765]}
  },
  fj40:{
    wheel:{at:[-.417,1.392,.071],tilt:-.768,style:'fj40'},eye:[0,.02,0],
    screen:{low:[1.465,-.277,.625],high:[1.856,-.17,.629]},
    dials:{at:[-.417,1.312,-.196],width:.16,tilt:-.3,top:140},
    centre:[0,1.812,-.12],glass:[-.82,1.445,.024,.95,2.2,.2],knob:[-.07,1.175,.26],
    badges:[{text:'TOYOTA',width:.27,at:[.02,.965,-1.437],colour:'#f1efe8'}],
    ride:.6,places:{front:[0,.645,-1.813],rear:[-.42,.86,1.918]}
  },
  fiat147:{
    handbrake:[0,.560,-.20],wheel:{at:[-.25,.875,-.499],tilt:-.74,style:'fiat147'},eye:[0,-.02,0],
    screen:{low:[.906,-.82,.67],high:[1.317,-.369,.52]},
    dials:{at:[-.25,.872,-.7],width:.215,tilt:-.36,top:180},
    centre:[0,1.24,-.345],glass:[-.7,.988,-.208,.75,1.35,.25],knob:[0,.73,-.32],
    badges:[{text:'147',width:.085,height:.034,at:[.42,.74,1.822],colour:'#1b1b1d'}],
    ride:.47,places:{front:[0,.62,-1.69,-.05],rear:[0,.63,1.825,.1]}
  },
  r18:{
    handbrake:[0,.472,-.055],wheel:{at:[-.37,.855,-.294],tilt:-.44},eye:[0,0,0],
    screen:{low:[.977,-.872,.658],high:[1.344,-.363,.5]},
    dials:{at:[-.4,.98,-.489],width:.355,height:.098,tilt:-.18,top:180,dials:[[.105,-.008,.038],[-.105,-.008,.038]]},
    centre:[0,1.27,-.322],glass:[-.857,.962,-.437,1.14,1.16,.03],knob:[0,.64,-.195],
    ride:.47,places:{front:[0,.44,-2.186],rear:[0,.705,2.177]}
  },
  leone:{
    handbrake:[-.02,.515,.05],wheel:{at:[-.355,.835,-.2825],tilt:-.42},eye:[0,0,0],
    screen:{low:[.993,-.828,.642],high:[1.321,-.342,.497]},
    dials:{at:[-.355,.862,-.514],width:.545,height:.106,tilt:-.12,top:180,style:'arc',dials:[[.085,0,.042],[-.095,0,.042]]},
    centre:[0,1.255,-.299],glass:[-.826,1.03,-.476,1.15,1.18,.03],knob:[0,.65,-.2],
    ride:.48,places:{front:[0,.44,-2.05],rear:[0,.654,2.1]},rack:{gutter:[.61,1.295],drop:.02}
  },
  mazda323:{
    handbrake:[0,.473,.002],wheel:{at:[-.35,.822,-.335],tilt:-.42},eye:[0,0,0],
    screen:{low:[.983,-.79,.665],high:[1.32,-.243,.535]},
    dials:{at:[-.35,.902,-.486],width:.31,height:.128,tilt:-.21,top:220,face:mazdaDials,dials:[[.092,-.003,.050],[-.092,-.003,.050]]},
    centre:[0,1.243,-.222],glass:[-.841,.970,-.45,1.24,1.22,.3],mirror:[-.858,.972,-.455],knob:[0,.61,-.202],
    lining:0x24262b,furnish:mazdaCloth,ride:.475,places:{front:[0,.435,-1.997],rear:[0,.445,1.973]}
  },
  sentra:SENTRA,
  // The same cabin, four millimetres lower, with the instruments of its owner.
  sentracoupe:{
    ...SENTRA,film:{cabin:.22,street:.84},wheel:{at:[-.35,.824,-.35],tilt:-.42},
    screen:{low:[.995,-.86,.675],high:[1.323,-.224,.54]},
    dials:{...SENTRA.dials,at:[-.35,.898,-.501],top:200,face:milesDials,dials:[null,[-.082,-.003,.052]]},
    centre:[0,1.247,-.211],glass:[-.85,.969,-.452,1.18,1.22,.3],mirror:[-.867,.971,-.457],knob:[0,.606,-.217],
    lining:0x24262b,furnish:coupeCloth,
    instruments:penixGauges({turbo:penixTurbo,shift:6000,eye:[-.35,1.126,.015],tach:[-.585,.988,-.5,.062],boost:[-.335,.898,-.44,.026],light:[.093,.01,.0152,.0172]}),
    ride:.471,places:{front:[0,.410,-2.092],rear:[0,.710,2.161]}
  },
  // The mirror hangs right of the middle: the first owner did not fit otherwise.
  r9:{
    handbrake:[0,.480,0],wheel:{at:[-.35,.826,-.3615],tilt:-.42},eye:[0,0,0],
    screen:{low:[.972,-.80,.68],high:[1.312,-.325,.52]},
    dials:{at:[-.358,.907,-.5505],width:.40,height:.136,tilt:-.20,top:200,face:r9Dials,dials:[[.092,-.002,.054],[-.092,-.002,.054]]},
    centre:[.125,1.232,-.255],glass:[-.872,.929,-.632,1.0,.98,.3],mirror:[-.885,.92,-.65],knob:[.006,.71,-.283],
    lining:0x232526,furnish:r9Cloth,ride:.475,places:{front:[0,.372,-2.02],rear:[0,.792,2.018]}
  },
  mx5:{
    wheel:{at:[-.3895,.72,-.205],tilt:-.34,style:'wood'},eye:[0,-.02,-.055],fov:66,crew:[0,.2],
    screen:{low:[.835,-.64,.655],high:[1.165,-.055,.53]},
    dials:{at:[-.3895,.758,-.4085],width:.345,height:.136,corner:.062,tilt:-.084,top:220,style:'roadster',dials:[[-.058,-.013,.0455],[.058,-.013,.0455]],
      small:[[-.1398,-.029,.0245],[0,.043,.0195],[.1397,-.029,.0245]]},
    centre:[-.05,1.092,-.075],glass:[-.786,.882,-.043,1.24,1.22,.12],oval:true,mirror:[-.842,.861,-.06],knob:[0,.56,-.157],
    popups:[.728,-1.42,.89,0],badges:[{text:'MX-5',width:.115,height:.02,at:[.33,.75,1.8835,-.24,.16]},{text:'MAZDA',width:.125,height:.018,at:[-.33,.75,1.8835,-.24,-.16]}],
    lining:0x141416,furnish:(groups,make,entry)=>{
      // The foot of the mirror, on the rail.
      const o=block(groups.interior,make('negro',0x141416),.11,.01,.045,0,1.169,-.056,.004,.45)
      o.name='interior mirror foot'
      // Neither model has the tail pipe.
      mesh(groups.carroceria,new T.CylinderGeometry(.026,.026,.2,20,1,true),make('cromo',0x9a9c9f),.47,.232,1.9,Math.PI/2).name='exhosto'
      if(entry.fangs)fangs(groups.carroceria,make('negro',0xf3efe2),[.262,.424,-1.895],.108)
    },
    ride:.45,places:{front:[0,.4,-1.97,-.03],rear:[0,.65,1.93]}
  },
  mazda323f:{
    handbrake:[-.027,.375,-.12],wheel:{at:[-.3962,.7268,-.3759],tilt:-.233},eye:[0,0,0],
    screen:{low:[.835,-.962,.73],high:[1.258,-.256,.53]},
    dials:{at:[-.395,.797,-.6],width:.33,height:.112,corner:.03,tilt:-.06,top:240,style:'trio',dials:[[.104,0,.047],[0,0,.047]]},
    centre:[0,1.175,-.237],glass:[-.857,.907,-.482,1.1,1.2,.2],mirror:[-.88,.907,-.49],knob:[0,.6,-.2],
    popups:[.676,-1.812,.76,0],lining:0x1a1a1c,
    ride:.47,places:{front:[0,.4,-2.185],rear:[0,.395,2.1]}
  },
  w123:{
    wheel:{at:[-.36,.83,-.4],tilt:-.36,style:'w123'},eye:[0,0,0],
    screen:{low:[.998,-.886,.765],high:[1.365,-.41,.655]},
    furnish:furnishW123,dials:{at:[-.36,.886,-.587],width:.37,height:.125,tilt:-.1,top:200,revs:6000,face:w123Clocks,
      dials:[[.119,-.003,.044],[0,-.003,.05]]},
    centre:[0,1.3,-.36],glass:[-.822,1.016,-.475,1.03,1.05,.2],mirror:[-.9,1.02,-.5],lever:[0,.7,-.12],
    ride:.5,places:{front:[0,.43,-2.2],rear:[0,.674,2.44]}
  },
  sprint:{
    handbrake:[0,.473,-.045],wheel:{at:[-.33,.8,-.36],tilt:-.42},eye:[0,0,0],
    screen:{low:[.93,-.765,.64],high:[1.29,-.215,.49]},
    dials:{at:[-.33,.868,-.499],width:.3,height:.128,tilt:-.21,top:180,style:'three',dials:[null,[0,-.006,.053]]},
    centre:[0,1.205,-.197],glass:[-.764,.938,-.462,1.1,1.2,.42],mirror:[-.78,.95,-.46],knob:[0,.6,-.198],
    furnish:sprintCloth,trinkets:{dancer:{at:[.1,.902,-.54],size:.67}},ride:.46,places:{front:[0,.465,-1.953],rear:[0,.668,1.708,-.1]}
  },
  swift:{
    handbrake:[0,.435,.145],wheel:{at:[-.33,.79,-.275],tilt:-.42,style:'swift'},eye:[0,0,0],
    screen:{low:[.900,-.79,.645],high:[1.266,-.14,.495]},
    dials:{at:[-.33,.82,-.465],width:.24,tilt:-.14,top:220},
    centre:[0,1.195,-.15],glass:[-.829,.935,-.396,1.05,1.2,.2],mirror:[-.86,.935,-.405],lever:[0,.555,-.12],
    floor:[[.25,1.2],[.24,-.45],[.36,-.85],[.8,-.9]],floorHalf:.69,
    lining:0x1c1d1f,furnish:swiftCabin,badges:[{width:.095,at:[0,.662,-1.788,-.72],colour:0xc9ccd0}],
    ride:.46,places:{front:[0,.425,-1.868],rear:[0,.665,1.739]}
  },
  corsa:{
    handbrake:[0,.480,.115],wheel:{at:[-.34,.845,-.30],tilt:-.42,style:'corsa'},eye:[0,0,0],
    screen:{low:[.925,-.87,.645],high:[1.325,-.24,.5]},
    dials:{at:[-.34,.875,-.482],width:.24,tilt:-.16,top:200},
    centre:[0,1.262,-.33],glass:[-.814,.985,-.548,1.05,1.1,.03],mirror:[-.85,.985,-.56],lever:[0,.6,-.14],
    floor:[[.25,1.2],[.24,-.45],[.36,-.85],[.8,-.9]],floorHalf:.69,
    lining:0x24262b,furnish:corsaCabin,trinkets:{pine:{at:[0,1.227,-.33],size:.85},mirror:{at:[0,1.262,-.33],stalk:.045}},badges:[{width:.052,at:[0,.628,-1.897,-.12],colour:0xc9ccd0}],
    ride:.47,places:{front:[0,.488,-1.985],rear:[0,.722,1.692,-.09]}
  },
  fiat750z:{
    handbrake:[0,.395,.015],wheel:{at:[-.31,.83,-.27],tilt:-.42,style:'fiat750z'},eye:[0,-.03,0],
    screen:{low:[.905,-.706,.5],high:[1.29,-.442,.44]},
    dials:{at:[-.31,.824,-.553],width:fiat750zClock.width,height:fiat750zClock.height,shape:fiat750zFace,sweep:2/3,tilt:-.16,top:120,hub:0xd23a30,needle:.72,face:fiat750zDial,dials:[null,fiat750zClock.dial]},
    centre:[0,1.235,-.385],glass:[-.672,.925,-.419,.82,1.42,.2],oval:true,mirror:[-.72,.925,-.43],lever:[0,.50,-.20],
    lining:'pintura',furnish:fiat750zCabin,trinkets:{pine:{at:[0,1.2,-.385],size:.8},mirror:{at:[0,1.235,-.385],stalk:.06}},
    ride:.46,places:{front:[0,.385,-1.545],rear:[0,.69,1.622,-.6]}
  },
  escarabajo:{
    handbrake:[0,.485,.015],wheel:{at:[-.30,.885,-.22],tilt:-.45,style:'escarabajo'},eye:[0,0,0],
    screen:{low:[1.045,-.532,.52],high:[1.325,-.365,.44]},
    dials:{at:beetleClock.at,width:beetleClock.size,height:beetleClock.size,shape:beetleFace,sweep:.72,tilt:0,top:160,needle:.82,face:beetleDial,dials:[null,beetleClock.dial]},
    centre:[0,1.285,-.31],glass:[-.756,1.038,-.314,1.1,1.2,.03],mirror:[-.75,1.03,-.35],lever:[0,.60,-.18],
    lining:'pintura',furnish:beetleCabin,
    ride:.5,places:{front:[0,.36,-1.99],rear:[0,.665,1.905,-.57]}
  },
  bmw2002:{
    handbrake:[0,.465,.135],wheel:{at:[-.345,.83,-.34],tilt:-.42,style:'sport'},eye:[0,0,0],
    screen:{low:[.888,-.844,.7],high:[1.317,-.434,.535]},
    dials:{at:[-.345,.862,-.522],width:.318,height:.112,tilt:-.14,top:200,style:'trio',dials:[[.104,0,.047],[0,0,.047]],rings:[[-.104,0,.049],[0,0,.049],[.104,0,.049]]},
    centre:[0,1.255,-.37],glass:[-.787,.935,-.295,1.02,1.4,.2],mirror:[-.81,.9,-.3],lever:[0,.56,-.14],
    floor:[[.25,1.2],[.24,-.45],[.36,-.85],[.8,-.9]],floorHalf:.68,
    lining:0x2a2a2c,furnish:bmwCabin,badges:[{text:'2002 ti',width:.14,at:[.447,.668,2.1595]}],
    ride:.47,places:{front:[0,.375,-1.965],rear:[0,.6,2.185]}
  },
  dart:{
    wheel:{at:[-.391,.869,-.318],tilt:-.43,style:'dart'},eye:[0,0,0],
    screen:{low:[.962,-.745,.74],high:[1.376,-.262,.5]},
    dials:DART,
    centre:[0,1.29,-.262],glass:[-.866,1.0,-.25,.84,1.45,.2],oval:true,mirror:[-.88,1.0,-.28],lever:[.0,.63,-.33],
    furnish:dartCabin,trinkets:{dancer:{at:[.1,.978,-.565],size:.7}},badges:[{text:'DART',width:.13,at:[.62,.905,2.655,-.1]}],
    ride:.5,places:{front:[0,.362,-2.338],rear:[0,.425,2.7]},
    // The automatic has its lever on the column.
    editions:{se:{lever:undefined,knob:[-.192,.9,-.406],dials:{...DART,automatic:true},badges:[{text:'DART',width:.13,at:[.62,.905,2.655,-.1]},{text:'SPECIAL EDITION',width:.17,height:.018,at:[.62,.87,2.66,-.1]}]}}
  },
  captiva:{
    wheel:{at:[-.335,1.035,-.4],tilt:-.4,style:'captiva'},eye:[0,0,0],
    screen:{low:[1.115,-1.13,.72],high:[1.595,-.335,.585]},
    dials:{at:[-.335,1.103,-.57],width:.292,height:.118,tilt:-.14,top:220,face:captivaDials,dials:[[-.083,-.006,.043],[.083,-.006,.043]],
      rings:[[-.083,-.006,.0465],[.083,-.006,.0465],[0,.031,.02]]},
    centre:[0,1.505,-.36],glass:[-.947,1.223,-.553,1.4,1.65,.2],mirror:[-.98,1.223,-.6],knob:[.01,.83,-.262],
    lining:0x3a3b3d,furnish:captivaCabin,
    badges:[{width:.15,at:[0,.893,-2.196,-.5]},{width:.13,at:[0,1.14,2.2]},{text:'CAPTIVA',width:.17,height:.022,at:[.49,.882,2.149,-.12,.23],colour:'#c9ccd0'}],
    ride:.58,places:{front:[0,.56,-2.28],rear:[0,.97,2.19]}
  },
  hilux:{
    wheel:{at:[-.37,1.155,-.46],tilt:-.42,style:'hilux'},eye:[0,0,0],
    screen:{low:[1.235,-1.255,.715],high:[1.715,-.545,.59]},
    dials:{at:[-.37,1.208,-.655],width:.298,height:.120,tilt:-.14,top:220,revs:6000,face:hiluxDials,dials:[[-.086,-.004,.047],[.086,-.004,.047]],
      rings:[[-.086,-.004,.0505],[.086,-.004,.0505]]},
    centre:[0,1.625,-.50],glass:[-.878,1.330,-.735,1.12,1.6,.31],mirror:[-.94,1.318,-.76],knob:[.012,.965,-.296],
    lining:0x2a2b2e,furnish:hiluxCabin,ride:.62,places:{front:[0,.615,-2.555],rear:[0,.60,2.745]}
  },
  carens:{
    wheel:{at:[-.35,.99,-.44],tilt:-.4,style:'carens'},eye:[0,0,0],
    screen:{low:[1.105,-1.375,.69],high:[1.497,-.45,.595]},
    dials:{at:[-.35,1.043,-.638],width:.29,height:.116,tilt:-.14,top:220,face:carensDials,dials:[[-.082,-.004,.046],[.082,-.004,.046]],
      rings:[[-.082,-.004,.0495],[.082,-.004,.0495]]},
    centre:[0,1.425,-.40],glass:[-.852,1.166,-.518,1.08,1.62,.54],oval:true,mirror:[-.875,1.176,-.46],knob:[.012,.78,-.30],
    floor:[[.31,1.92],[.31,1.1],[.27,.3],[.25,-.75],[.42,-1.12],[.85,-1.16]],floorHalf:.78,
    lining:0x2c2d30,tint:.76,furnish:carensCabin,ride:.52,places:{front:[0,.545,-2.285],rear:[0,.885,2.18]}
  },
  prado:{
    wheel:{at:[-.365,1.17,-.31],tilt:-.42,style:'prado'},eye:[0,0,0],
    screen:{low:[1.300,-1.0,.715],high:[1.712,-.375,.60]},
    dials:{at:[-.365,1.222,-.482],width:.312,height:.124,tilt:-.14,top:200,revs:6000,face:pradoDials,dials:[[-.088,-.004,.046],[.088,-.004,.046]],
      rings:[[-.088,-.004,.0495],[.088,-.004,.0495]]},
    centre:[0,1.628,-.34],glass:[-.931,1.352,-.597,1.65,2.10,.30],mirror:[-.99,1.345,-.62],knob:[.018,.965,-.158],crew:[.09,.03],
    badges:[{text:'LAND CRUISER',width:.40,height:.027,at:[0,1.130,2.4275,-.04],colour:'#3a3c40'}],
    lining:0xb0a793,shade:1.16,furnish:(groups,make)=>{pradoCabin(groups);pradoFront(groups,make)},signals:true,
    ride:.62,places:{front:[0,.735,-2.335],rear:[0,.985,2.36]}
  },
  // The wheel, the lever and the cabin come with the model: tools/carros/niva.py.
  niva:{
    handbrake:[0,.575,.05],wheel:{at:[-.412,1.032,-.23],tilt:-.599},eye:[0,0,0],
    screen:{low:[1.100,-.546,.664],high:[1.530,-.207,.598]},
    dials:{at:[-.412,1.0388,-.4090],width:.165,height:.066,tilt:-.361,top:180,revs:8000,shape:nivaShape,face:nivaDials,dials:nivaClocks,needle:.95,rings:nivaClocks},
    centre:[-.003,1.452,-.185],glass:[-.905,1.131,-.322,.95,2.05,.17],mirror:[-.91,1.13,-.31],knob:[.060,.895,-.290],
    crew:[.10,.03],furnish:nivaCabin,signals:true,
    ride:.56,places:{front:[0,.507,-1.790],rear:[0,.711,1.852]}
  },
  // The saloon and the body come from Curva Ciega: tools/carros/lc78.py.
  lc78:{
    handbrake:lc78Brake,wheel:lc78Wheel,eye:[0,0,0],
    screen:{low:[1.392,-.762,.69],high:[1.826,-.523,.62]},
    dials:{at:[-.36,1.333,-.423],width:.322,height:.130,tilt:-.16,top:180,revs:6000,face:lc78Dials,dials:[[-.0985,.002,.0505],[.0985,.002,.0505]]},
    centre:[0,1.752,-.446],glass:[-.938,1.448,-.526,1.10,2.0,.26],mirror:[-.94,1.45,-.54],knob:lc78Knob,
    crew:[.15,0],furnish:lc78Cabin,signals:true,
    ride:.62,places:{front:[0,.645,-2.358],rear:[-.401,.932,2.588]}
  },
  // The long car cut short and lowered: tools/carros/palomo.py.
  palomo:{
    handbrake:palomoBrake,wheel:palomoWheel,eye:[0,0,0],
    screen:{low:[1.277,-.572,.69],high:[1.711,-.333,.62]},
    dials:{at:[-.36,1.218,-.233],width:.322,height:.130,tilt:-.16,top:180,revs:6000,face:palomoDials,dials:[[-.0985,.002,.0505],[.0985,.002,.0505]]},
    centre:[0,1.637,-.256],glass:[-.925,1.290,-.336,.88,2.44,.26],mirror:[-.93,1.29,-.35],knob:palomoKnob,
    furnish:palomoCabin,signals:true,crew:[.13,.05],badges:[{text:'TOYOTA',width:.335,height:.060,at:[0,.903,-1.978],colour:'#f4f4f2'}],
    ride:.50,places:{front:[0,.558,-2.384],rear:[-.401,.817,1.978]}
  },
  duster:{
    wheel:{at:[-.3755,1.0485,-.458],tilt:-.42,style:'duster'},eye:[0,0,0],
    screen:{low:[1.092,-1.066,.70],high:[1.490,-.297,.60]},
    dials:{at:[-.3755,1.084,-.632],width:.30,height:.122,tilt:-.14,top:220,face:dusterDials,dials:[[-.0885,-.005,.049],[.0885,-.005,.049]],
      rings:[[-.0885,-.005,.0515],[.0885,-.005,.0515]]},
    centre:[-.003,1.395,-.42],glass:[-.910,1.115,-.665,1.06,1.52,.333],oval:true,mirror:[-.93,1.115,-.72],lever:[0,.70,-.285],
    lining:0x37383b,furnish:dusterCabin,
    badges:[{text:'DUSTER',colour:'#a4a8ac',width:.150,height:.020,at:[-.40,.985,2.0885,-.13]},{text:'4x4',colour:'#a4a8ac',width:.060,height:.024,at:[.43,.985,2.0885,-.13]}],
    ride:.55,places:{front:[0,.594,-2.168],rear:[0,.867,2.110,-.10]}
  },
  corollacross:{
    wheel:{at:[-.36,1.0,-.42],tilt:-.4,style:'corollacross'},eye:[0,0,0],
    screen:{low:[1.105,-1.13,.74],high:[1.492,-.36,.60]},
    // The needle on the left follows the power of the whole system, not the revs.
    dials:{at:[-.36,1.040,-.668],width:.306,height:.134,tilt:-.14,top:200,face:crossDials,first:powerSweep,hand:0xffffff,glow:.62,
      dials:[[-.0745,-.012,.036,1,0,.28],[0,-.0265,.0560,.5,-.5,.62]]},
    centre:[0,1.415,-.37],glass:[-.955,1.150,-.522,1.58,1.72,.54],oval:true,mirror:[-.96,1.150,-.50],knob:[0,.80,-.305],
    lining:0x26272a,furnish:crossCabin,bareLens:true,
    ride:.55,places:{front:[0,.441,-2.262],rear:[0,.838,2.122,-.34]}
  },
  twingo:{
    handbrake:[0,.415,.025],wheel:{at:[-.35,.893,-.455],tilt:-.44},eye:[0,0,0],
    screen:{low:[.97,-1.19,.63],high:[1.34,-.36,.5]},
    dials:{at:[0,.9655,-.7875],width:.206,height:.0435,tilt:-.1,digital:'#7dffb0'},
    centre:[0,1.265,-.374],glass:[-.858,.955,-.717,1.25,1.5,.04],oval:true,mirror:[-.858,.955,-.75],lever:[0,.555,-.405],
    ride:.47,places:{front:[0,.46,-1.755],rear:[0,.7,1.6]}
  },
  // Everything but the needles comes with the model: march.py.
  march:{
    handbrake:[-.03,.515,-.12],wheel:{at:[-.3202,.9259,-.3715],tilt:-.5287},eye:[0,0,0],
    screen:{low:[1.012,-.997,.63],high:[1.376,-.386,.545]},
    dials:{at:[-.3196,.9252,-.663],width:.21,tilt:-.262,top:220,bare:true,dials:[[-.069,0,.031,1.028,-.106],[0,0,.055,.663,-.489,.55]]},
    centre:[-.008,1.283,-.305],glass:[-.8205,1.021,-.568,1.08,1.3,.2],mirror:[-.84,1.026,-.6],knob:[0,.65,-.27],
    lining:0x232326,furnish:marchCabin,
    badges:[{text:'MARCH',width:.115,height:.02,at:[-.36,.80,1.699,-.16,-.12]}],
    ride:.48,places:{front:[0,.49,-1.962],rear:[0,.445,1.784,-.24]}
  },
  picanto:{
    wheel:{at:[-.325,.905,-.365],tilt:-.38,style:'picanto'},eye:[0,0,0],
    screen:{low:[1.0,-1.1,.7],high:[1.385,-.43,.56]},
    dials:{at:[-.325,.972,-.535],width:.285,height:.108,tilt:-.14,top:200,face:picantoDials,dials:[[-.0925,0,.043],[.0925,0,.043]]},
    centre:[0,1.315,-.42],glass:[-.858,.99,-.65,1.25,1.5,.2],mirror:[-.86,1.0,-.68],knob:[0,.745,-.2],
    furnish:picantoTaxi,trinkets:{dog:{at:[.37,.990,-.66],size:1.45}},ride:.48,places:{front:[0,.4,-1.89],rear:[0,.45,1.72]}
  }
}
// The private GT-Line shares its shell and its dash with the taxi.
const {trinkets:_dog,...PICANTO}=fittings.picanto
fittings.picantogt={...PICANTO,wheel:{...PICANTO.wheel,style:'picantogt'},dials:{...PICANTO.dials,trip:'23 460 km'},furnish:picantoGT}

// Velour in broad stripes, as on the seats of the time.
function velour(){
  if(typeof document==='undefined')return null
  const map=canvasMap(256,256,(c,w,h)=>{
    c.fillStyle='#4c4d54';c.fillRect(0,0,w,h)
    for(let x=0;x<w;x+=32){
      c.fillStyle='#3a3b42';c.fillRect(x,0,5,h)
      c.fillStyle='#5d5e66';c.fillRect(x+16,0,2,h)
    }
  })
  map.wrapS=map.wrapT=T.RepeatWrapping
  return map
}

// The source model of the Monza is an empty shell. This is its cabin: dash,
// seats, door cards, parcel shelf and roof lining.
function monzaCabin(groups){
  const cabin=group(groups.interior)
  const make=(name,color,roughness,extra)=>new T.MeshStandardMaterial({name:'Car '+name,color,roughness,side:T.DoubleSide,...extra})
  const dark=make('monza dash',0x222328,.72),mid=make('monza trim',0x33343a,.84),cloth=make('monza cloth',0xffffff,.95,{map:velour()})
  const light=make('monza roof',0x8b8981,.95),black=make('monza black',0x0c0c0e,.5),chrome=make('monza bright',0xb4b7bb,.3,{metalness:.8})
  // Dash: a long shelf, a stepped face, the hood over the dials and a stack.
  block(cabin,dark,1.36,.05,.36,0,.835,-.66,.022,.07)
  block(cabin,dark,1.34,.17,.22,0,.735,-.61,.03,-.12)
  block(cabin,mid,1.3,.09,.16,0,.62,-.6,.025,-.3)
  block(cabin,dark,.36,.03,.17,-.36,.912,-.52,.013,-.06)
  for(const s of [-1,1])block(cabin,dark,.028,.12,.16,-.36+s*.168,.857,-.52,.012)
  block(cabin,black,.32,.1,.01,-.36,.83,-.476,.003,-.14)
  block(cabin,dark,.26,.34,.14,0,.68,-.52,.018,-.16)
  for(const y of [.8,.735])for(let i=-1;i<2;i+=2)for(let k=0;k<5;k++)block(cabin,y>.77?black:mid,.095,.006,.012,i*.056,y+.02-k*.01,-.455-(.8-y)*-.16,.002)
  block(cabin,black,.2,.05,.012,0,.665,-.434,.003,-.16)
  for(const x of [-.075,.075])mesh(cabin,new T.CylinderGeometry(.011,.012,.018,16),chrome,x,.665,-.424,Math.PI/2)
  for(const x of [-.6,.6])for(let k=0;k<4;k++)block(cabin,black,.1,.006,.012,x,.83-k*.013,-.49,.002)
  block(cabin,black,.4,.1,.01,.4,.735,-.493,.004,-.12)
  // Tunnel, seats and bench.
  block(cabin,mid,.2,.16,1.3,0,.33,.05,.04)
  block(cabin,dark,.17,.05,.4,0,.43,-.16,.018)
  tube(cabin,dark,.013,[[.02,.44,.16],[.02,.5,.1],[.02,.53,.02]],8,10)
  for(const x of [-.36,.36]){
    block(cabin,cloth,.47,.15,.5,x,.4,.3,.05,.09)
    block(cabin,cloth,.46,.56,.13,x,.7,.6,.05,.24)
    block(cabin,cloth,.25,.14,.08,x,1.035,.69,.032,.2)
    for(const s of [-1,1]){
      block(cabin,mid,.075,.18,.48,x+s*.215,.42,.3,.034,.09)
      block(cabin,mid,.08,.5,.16,x+s*.205,.69,.585,.036,.24)
      mesh(cabin,new T.CylinderGeometry(.006,.006,.1,8),chrome,x+s*.06,.95,.67,.2)
    }
  }
  block(cabin,cloth,1.24,.17,.46,0,.4,1.02,.05,.08)
  block(cabin,cloth,1.24,.5,.13,0,.66,1.26,.05,.32)
  block(cabin,mid,1.3,.02,.36,0,.875,1.46,.006)
  // Four doors, with an arm rest and a winder on each.
  for(const s of [-1,1]){
    block(cabin,mid,.03,.46,.85,s*.715,.55,-.155,.008,0,0,s*.09)
    block(cabin,cloth,.012,.17,.72,s*.7,.63,-.14,.005,0,0,s*.09)
    block(cabin,dark,.055,.045,.32,s*.675,.6,-.02,.018)
    block(cabin,mid,.03,.46,.9,s*.706,.55,.76,.008,0,0,s*.09)
    block(cabin,cloth,.012,.17,.66,s*.691,.63,.7,.005,0,0,s*.09)
    block(cabin,dark,.055,.045,.3,s*.667,.6,.74,.018)
    for(const z of [-.24,.5])tube(cabin,chrome,.007,[[s*.683,.5,z],[s*.665,.5,z],[s*.665,.55,z+.05]],6,8)
    // The pillar between the doors, down to the sill.
    block(cabin,dark,.03,.37,.075,s*.602,.995,.307,.012,.12,0,s*.3)
    block(cabin,dark,.035,.5,.075,s*.712,.55,.285,.01,0,0,s*.09)
  }
  block(cabin,light,.96,.012,.84,0,1.24,.27,.004)
  batch(cabin)
  for(const o of cabin.children){
    o.name='interior '+o.material.name
    o.castShadow=o.receiveShadow=true
  }
}
