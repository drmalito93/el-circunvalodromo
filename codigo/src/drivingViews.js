// Both onboard cameras look through the same cabin, glass and mirrors.
// Effects and audio use the interior mix for either driver's position.
export const views=['Cockpit','Hood','Chase','Shoulder']
export const shoulderView=3
export const insideMode=mode=>mode===shoulderView?0:mode

// Keep the lens and cabin steady at rest. Fade motion back in smoothly
// over the first few km/h, in either direction, without gating impacts.
export function rollingMotion(speed=0){
  const t=Math.min(1,Math.max(0,(Math.abs(speed)-.4)/6))
  return t*t*(3-2*t)
}

export function selectView(code,current){
  if(code==='KeyC')return (current+1)%views.length
  if(/^Digit[1-4]$/.test(code))return +code.at(-1)-1
  return null
}

// The shoulder mount is fixed to the cage behind the driver. Place both
// the road and the near pass from its optical centre in car coordinates.
export const mount=Object.freeze({
  x:.347,y:.046,z:.516,
  pitch:.111,yaw:-.018,fov:56.2
})

// Offsets from the saloon seat rails. Use the same hard points for the crew,
// the moving trim shadow map, the road pass and the rear-facing camera.
const perches={
  standard:{driver:[0,0,0],rear:[1.175,.416],deck:[1.079,2.088]},
  sport:{driver:[0,-.043,.096],rear:[1.126,.489],deck:[1.089,2.171]},
  eleven:{driver:[.021,-.029,.021],rear:[1.169,.432],deck:[1.068,2.128]},
  renault4:{driver:[.05,-.005,.145],rear:[1.29,.62],deck:[1.14,1.86]},
  logan:{driver:[-.055,.035,-.05],rear:[1.33,.75],deck:[1.27,1.95]},
  spark:{driver:[-.008,-.131,-.065],rear:[1.27,.75],deck:[1.27,1.72]},
  aveo:{driver:[-.071,.013,-.149],rear:[1.33,.8],deck:[1.3,1.8]},
  monza:{driver:[-.02,-.159,.108],rear:[1.16,.85],deck:[1.12,2.1]},
  fiat147:{driver:[.09,-.084,-.071],rear:[1.22,.75],deck:[1.2,1.85]},
  npr:{driver:[-.12,.795,-2.43],rear:[1.95,4.1],deck:[1.15,4.1],rail:{...mount,z:.446}},
  buseta:{driver:[-.16,.605,-1.772],rear:[1.75,4.05],deck:[1.25,4.2],rail:{...mount,z:.60}},
  busetap300:{driver:[-.16,.605,-1.772],rear:[1.75,4.05],deck:[1.25,4.2],rail:{...mount,z:.60}},
  sprinter:{driver:[-.137,.485,-.957],rear:[1.95,1.9],deck:[1.32,3.0],rail:{...mount,z:.40}},
  gasimba:{driver:[-.16,.805,-1.552],rear:[2.05,4.4],deck:[1.35,4.6],rail:{...mount,z:.40}},
  sitp:{driver:[-.16,.685,-2.592],rear:[1.95,4.5],deck:[1.45,4.65],rail:{...mount,z:-.22}},
  hibrido:{driver:[-.21,.685,-4.642],rear:[2.05,6.35],deck:[1.45,6.55],rail:{...mount,z:-2.27}},
  volqueta:{driver:[-.135,.625,-.44],rear:[1.95,.6],deck:[2.35,2.9],rail:{...mount,z:.30}},
  fj40:{driver:[-.077,.433,.499],rear:[1.72,1.1],deck:[1.62,2.2]},
  r18:{driver:[-.03,-.095,.125],rear:[1.16,.85],deck:[1.1,2.15]},
  leone:{driver:[-.015,-.1,.14],rear:[1.16,.9],deck:[1.3,2.12]},
  mx5:{driver:[-.05,-.225,.225],rear:[1.1,.6],deck:[1.05,1.9]},
  swift:{driver:[.02,-.13,.06],rear:[1.24,.75],deck:[1.2,1.75]},
  corsa:{driver:[.02,-.13,.05],rear:[1.23,.75],deck:[1.2,1.75]},
  fiat750z:{driver:[.03,-.1,.03],rear:[1.24,.72],deck:[1.2,1.55]},
  escarabajo:{driver:[.04,-.03,.04],rear:[1.30,.85],deck:[1.28,1.9]},
  mazda323f:{driver:[-.04,-.19,.03],rear:[1.16,.85],deck:[1.1,2.0]},
  w123:{driver:[-.02,-.095,.028],rear:[1.28,.85],deck:[1.22,2.45]},
  sprint:{driver:[.01,-.135,.06],rear:[1.17,.75],deck:[1.15,1.8]},
  r9:{driver:[-.01,-.095,.055],rear:[1.24,.85],deck:[1.2,1.98]},
  mazda323:{driver:[-.005,-.11,.08],rear:[1.2,.8],deck:[1.2,1.88]},
  sentra:{driver:[-.005,-.105,.065],rear:[1.2,.85],deck:[1.12,2.05]},
  sentracoupe:{driver:[-.005,-.135,.065],rear:[1.17,.85],deck:[1.09,2.05]},
  bmw2002:{driver:[-.005,-.129,.088],rear:[1.22,.8],deck:[1.16,2.15]},
  dart:{driver:[-.05,-.075,.11],rear:[1.25,.95],deck:[1.2,2.6]},
  captiva:{driver:[.005,.1,.05],rear:[1.52,.9],deck:[1.5,2.2]},
  hilux:{driver:[-.03,.215,0],rear:[1.65,.62],deck:[1.45,2.55]},
  carens:{driver:[-.01,.05,.03],rear:[1.45,.9],deck:[1.42,2.1]},
  prado:{driver:[-.025,.235,.14],rear:[1.66,1.1],deck:[1.6,2.35]},
  niva:{driver:[-.07,.075,.19],rear:[1.60,.75],deck:[1.52,1.80]},
  lc78:{driver:[-.02,.415,.19],rear:[1.84,.75],deck:[1.72,2.35]},
  palomo:{driver:[-.02,.30,.38],rear:[1.60,.75],deck:[1.60,2.05]},
  duster:{driver:[-.035,.115,.0],rear:[1.55,.9],deck:[1.50,2.12]},
  corollacross:{driver:[-.02,.043,.03],rear:[1.47,.9],deck:[1.45,2.05]},
  twingo:{driver:[-.01,-.1,.08],rear:[1.24,.75],deck:[1.25,1.7]},
  march:{driver:[.02,-.02,.07],rear:[1.33,.8],deck:[1.32,1.85]},
  picanto:{driver:[.015,-.03,.075],rear:[1.36,.75],deck:[1.33,1.75]},
  picantogt:{driver:[.015,-.03,.075],rear:[1.36,.75],deck:[1.33,1.75]},
  pickup:{driver:[0,.09,-.116],rear:[1.264,.131],deck:[1.239,2.408],
    rail:{...mount,x:.377,z:.378,pitch:.122,yaw:.011,fov:64.5}}
}
for(const p of Object.values(perches)){
  p.rail??=mount
  const [x,y,z]=p.driver
  p.origin=[x-.34,1.245+y,.04+z]
}
export const perch=key=>perches[key]??perches.standard
