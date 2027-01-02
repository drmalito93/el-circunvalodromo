// Coordinates use the same metre frame as the 3D model (nose at -Z).
// FIA 5496 p.2 gives 860 kg with spare and fluids, no petrol or tools.
// The Renault 12 saloon's 525/375 kg running-order split is the reference
// for the longitudinal moment, not a measured weight of a rally Dacia.
export const wheelbase=2.441
export const tank={z:1.695,y:.315,capacity:50}
const fuelKg=.743
const stockMotor={block:113,gearbox:35,gearZ:-1.042,extras:0,rideHeight:0}
// Net change after removing the boot, parcel shelf and rear screen, then
// adding the glazed hatch, long roof, extended floor and cargo framing.
// Scale to 960 kg in running order. The service book's 520/425 axle
// weights are a proxy for the split. Height and radii are estimated.
const estateBody={kg:960-860-tank.capacity*fuelKg,z:1.04,y:.932,radius2:.79}
// Distinct shell datums, measured from the middle of the wheelbase. Curb
// mass includes fuel, no crew. The 1304 workshop table gives 600/480 kg.
// The 1100 S uses the 1100's mass and Renault 8 rear bias as a proxy.
// Fuel heights, unladen CG heights and shell yaw radii are estimated.
const sportShell={kg:900,front:.589,height:.484,wheelbase:2.24,yawRadius:.998,
  tank:{z:1.533,y:.367,capacity:50},crewZ:.013,crewY:.741}
const elevenShell={kg:760,front:.375,height:.491,wheelbase:2.27,yawRadius:.981,
  tank:{z:.883,y:.599,capacity:38},crewZ:-.063,crewY:.748}
const pickupShell={kg:1080,front:600/1080,height:.592,wheelbase:2.675,yawRadius:1.239,
  tank:{z:.706,y:.346,capacity:50},crewZ:-.196,crewY:.844}
// Renault 4 TSE Líder: 740 kg with 58% over the front wheels. Longitudinal
// engine behind the front axle, gearbox ahead of it, 34 L tank at the back.
const renault4Shell={kg:740,front:.58,height:.5,wheelbase:2.446,yawRadius:.96,
  tank:{z:.95,y:.3,capacity:34},crewZ:.13,crewY:.72}
// GTL Master, 720 kg and 57% in front, from the same build of the car.
const masterShell={...renault4Shell,key:'renault4',kg:720,front:.57}
// The cars of Bogotá. Kerb masses are the makers' figures. Axle split, height
// of the centre of gravity and yaw radius are estimates.
const street=(kg,front,height,wheelbase,yawRadius,tank,crewZ,crewY,motor)=>({shell:{kg,front,height,wheelbase,yawRadius,tank,crewZ,crewY},...motor})
const inline=(block,gearbox,blockZ,gearZ)=>({block,gearbox,blockZ,gearZ})
const transverse=(block,gearbox,z)=>({block,gearbox,blockZ:z,gearZ:z+.1})
export const installations={
  logan:street(1040,.6,.53,2.615,1.13,{z:.85,y:.32,capacity:50},.13,.78,transverse(118,34,-1.42)),
  spark:street(790,.61,.52,2.346,.95,{z:.75,y:.3,capacity:35},.06,.73,transverse(82,30,-1.3)),
  aveo:street(1070,.61,.53,2.477,1.08,{z:.8,y:.32,capacity:45},.05,.8,transverse(122,36,-1.38)),
  monza:street(1060,.61,.5,2.609,1.14,{z:.95,y:.3,capacity:61},.3,.63,transverse(128,36,-1.45)),
  fiat147:street(790,.62,.5,2.228,.94,{z:.8,y:.32,capacity:38},.1,.68,transverse(94,30,-1.3)),
  fj40:street(1750,.54,.7,2.373,1.16,{z:.75,y:.62,capacity:62},.62,1.18,{block:270,gearbox:88,blockZ:-1.02,gearZ:-.3}),
  // 3,400 kg of truck and bed, and a car of 1,680 kg on top of it.
  npr:street(5080,.49,1.1,4.4745,1.72,{z:-.1,y:.62,capacity:100},-2.3,1.75,{block:390,gearbox:95,blockZ:-2.35,gearZ:-1.55}),
  // 5,300 kg of truck and body, and 2,400 kg of crates that are still to deliver.
  gasimba:street(7700,.42,1.18,5.51,2.05,{z:-.3,y:.72,capacity:190},-1.38,1.75,{block:640,gearbox:150,blockZ:-2.75,gearZ:-1.85}),
  // Longitudinal diesel over the front axle, tank under the driver.
  sprinter:street(2400,.55,.74,3.665,1.45,{z:-.55,y:.42,capacity:75},-.72,1.05,{block:208,gearbox:52,blockZ:-1.95,gearZ:-1.25}),
  // C-30 chassis with its body, a full tank and nobody on the seats.
  p300:street(3580,.42,.98,3.65,1.78,{z:.6,y:.62,capacity:95},-1.5,1.45,{block:248,gearbox:65,blockZ:-1.75,gearZ:-1.0}),
  buseta:street(3650,.42,.98,3.65,1.78,{z:.6,y:.62,capacity:95},-1.5,1.45,{block:265,gearbox:80,blockZ:-1.75,gearZ:-1.0}),
  // NQR chassis with its body, a full tank and nobody on the seats.
  sitp:street(5250,.41,1.05,4.475,2.12,{z:.5,y:.55,capacity:140},-2.33,1.53,{block:480,gearbox:115,blockZ:-2.55,gearZ:-1.6}),
  // Volvo gives what its axles carry, 7.5 and 12 tonnes, but not what the empty bus
  // weighs. Engine, motor and gearbox lie behind the rear axle.
  hibrido:street(11600,.35,1.10,6,3.25,{z:1.55,y:.60,capacity:200},-4.38,1.60,{block:520,gearbox:330,blockZ:5.1,gearZ:4.1}),
  // Dump truck with its bed empty. The bed, the hoist and the heavy axle press
  // the twin tyres down, which it needs to climb.
  volqueta:street(5400,.38,1.05,3.53,1.6,{z:-.55,y:.75,capacity:150},-.45,1.45,{block:530,gearbox:120,blockZ:-1.75,gearZ:-.95}),
  // Longitudinal engines ahead of the front axle, gearbox behind it.
  r18:street(940,.6,.52,2.438,1.12,{z:1.02,y:.33,capacity:53},.2,.7,{block:125,gearbox:38,blockZ:-1.55,gearZ:-1.02}),
  leone:street(1050,.57,.53,2.445,1.13,{z:1.05,y:.33,capacity:55},.2,.72,{block:102,gearbox:64,blockZ:-1.62,gearZ:-.95}),
  mx5:street(955,.52,.45,2.3025,1.02,{z:.78,y:.38,capacity:45},.5,.53,inline(128,37,-.98,-.3)),
  swift:street(810,.62,.5,2.265,1.0,{z:.75,y:.3,capacity:40},.2,.6,transverse(92,32,-1.33)),
  corsa:street(880,.61,.52,2.443,1.03,{z:.75,y:.3,capacity:46},.2,.6,transverse(104,33,-1.33)),
  // Engine behind the rear axle, gearbox ahead of it and the tank in the nose.
  fiat750z:street(640,.42,.5,1.9997,.86,{z:-.95,y:.55,capacity:30},.18,.68,inline(92,30,1.3,.8)),
  // The Beetle carries its flat four behind the rear axle too.
  escarabajo:street(820,.41,.53,2.4,1.0,{z:-1.05,y:.55,capacity:40},.17,.75,inline(98,32,1.6,1.0)),
  mazda323f:street(1085,.62,.5,2.4992,1.12,{z:.95,y:.3,capacity:55},.2,.6,transverse(122,36,-1.4)),
  w123:street(1445,.52,.54,2.8353,1.28,{z:1.55,y:.5,capacity:65},.25,.72,inline(228,42,-1.36,-.55)),
  sprint:street(720,.62,.51,2.345,.95,{z:.75,y:.3,capacity:33},.27,.55,transverse(72,28,-1.3)),
  mazda323:street(900,.61,.52,2.4,1.02,{z:.78,y:.3,capacity:48},.2,.62,transverse(102,33,-1.32)),
  sentra:street(1040,.61,.52,2.43,1.13,{z:.9,y:.3,capacity:50},.2,.62,transverse(118,36,-1.36)),
  // Lower on its springs, with the turbo, its pipes and the intercooler in front.
  sentracoupe:street(1045,.625,.485,2.43,1.12,{z:.9,y:.27,capacity:50},.2,.59,transverse(134,38,-1.36)),
  r9:street(935,.61,.52,2.483,1.08,{z:.82,y:.32,capacity:47},.2,.63,transverse(122,34,-1.36)),
  bmw2002:street(990,.54,.52,2.5118,1.12,{z:1.6,y:.38,capacity:46},.27,.64,inline(138,34,-1.22,-.45)),
  // The Dart in both versions: 225 six, and 318 V8 with everything fitted.
  dart:street(1480,.55,.55,2.9065,1.35,{z:1.75,y:.42,capacity:68},.35,.68,inline(215,42,-1.45,-.55)),
  dartse:street(1560,.56,.55,2.9065,1.35,{z:1.75,y:.42,capacity:68},.35,.68,inline(248,58,-1.42,-.55)),
  // LS trim with the four-cylinder and front drive: 3,760 lb.
  captiva:street(1680,.58,.66,2.7048,1.27,{z:1.0,y:.42,capacity:73},.03,.95,transverse(146,92,-1.52)),
  // The maker's 2,075 kg for the 2.8 diesel with the automatic, and 80 litres of tank.
  hilux:street(2075,.57,.72,3.085,1.42,{z:.62,y:.52,capacity:80},-.02,1.07,{block:262,gearbox:112,blockZ:-1.55,gearZ:-.72}),
  // Two litres and the automatic: 1,469 kg empty.
  carens:street(1469,.59,.60,2.75,1.24,{z:.85,y:.33,capacity:58},.05,.86,transverse(124,82,-1.52)),
  // 2,150 kg empty on the Colombian sheet, with an iron four and a full-time transfer case.
  prado:street(2150,.53,.73,2.8253,1.33,{z:.95,y:.55,capacity:87},.13,1.1,{block:270,gearbox:135,blockZ:-1.28,gearZ:-.35}),
  // 1,150 kg at the kerb, with the iron four and the gearbox lengthwise and the transfer case under the seats.
  niva:street(1150,.57,.62,2.2053,1.02,{z:.95,y:.55,capacity:42},.24,.86,{block:118,gearbox:62,blockZ:-1.05,gearZ:-.25}),
  // 2,135 kg at the kerb as published, with the long iron six over the front axle. The rack,
  // the steel bumper and the spare wheel raise it and send some weight back.
  lc78:street(2135,.52,.80,2.9806,1.40,{z:.85,y:.58,capacity:90},.10,1.20,{block:345,gearbox:125,blockZ:-1.45,gearZ:-.50}),
  // Between the FJ70 and the HZJ73 of the published sheets, plus the cabin and the steel bumpers.
  palomo:street(1920,.53,.68,2.60,1.22,{z:.75,y:.48,capacity:90},.14,1.00,{block:290,gearbox:115,blockZ:-1.25,gearZ:-.40}),
  // 1,356 kg empty, as published in Colombia for the 4x4, and a full tank.
  duster:street(1394,.58,.63,2.675,1.19,{z:.72,y:.40,capacity:50},-.02,.93,transverse(134,68,-1.46)),
  // 1,400 kg empty in the hybrid with 18-inch wheels. Its battery lies under the back seat.
  corollacross:street(1400,.59,.59,2.6285,1.17,{z:.86,y:.33,capacity:36},.09,.86,transverse(115,96,-1.42)),
  twingo:street(850,.62,.52,2.347,.96,{z:.72,y:.3,capacity:40},.1,.73,transverse(88,31,-1.33)),
  // 916 kg empty, as published in Colombia, and a full tank of 41 litres.
  march:street(946,.62,.53,2.4476,1.04,{z:.75,y:.3,capacity:41},.09,.78,transverse(108,33,-1.36)),
  // 887 kg empty with the five-speed box, five more than the one-litre taxi.
  picantogt:street(887,.625,.525,2.4,.98,{z:.75,y:.3,capacity:35},.1,.78,transverse(92,32,-1.33)),
  picanto:street(882,.62,.53,2.4,.98,{z:.75,y:.3,capacity:35},.1,.78,transverse(82,31,-1.32)),
  renault4:{shell:renault4Shell,block:98,gearbox:31,blockZ:-.98,gearZ:-1.42},
  renault4Master:{shell:masterShell,block:98,gearbox:31,blockZ:-.98,gearZ:-1.42},
  standard:stockMotor,
  sport:{shell:sportShell,block:116,gearbox:39,blockZ:-1.4685,gearZ:-.9155},
  eleven:{shell:elevenShell,block:98,gearbox:33,blockZ:1.508,gearZ:.925},
  pickup:{shell:pickupShell,block:122,gearbox:47,blockZ:-1.686,gearZ:-1.127},
  break:{...stockMotor,body:estateBody},
  r100:{block:123,gearbox:42,gearZ:-1.013,extras:6,rideHeight:.003},
  gordini:{block:117,gearbox:42,gearZ:-1.013,extras:2,rideHeight:-.016}
}
const blockZ=-1.569
const blockY=.477
const stock=installations.standard
const baseMass=860-stock.block-stock.gearbox
const fullMass=860+tank.capacity*fuelKg
const baseZ=fullMass*(.5-525/900)*wheelbase-tank.capacity*fuelKg*tank.z-
  stock.block*blockZ-stock.gearbox*stock.gearZ
const baseY=860*.504-stock.block*blockY-stock.gearbox*.304
const shellYaw=858
const square=x=>x*x

// Calibrate the bare body's moment to the factory curb split before
// replacing full fuel with the actual stage fill and adding both seats.
function weighShell(key,e,litres,crew){
  const s=e.shell,t=s.tank,f=t.capacity*fuelKg
  const dryMass=s.kg-f+crew
  const moment=s.kg*(.5-s.front)*s.wheelbase-f*t.z+s.crewZ*crew
  const vertical=s.kg*s.height-f*t.y+s.crewY*crew
  const bare=s.kg-f-e.block-e.gearbox
  const polar=bare*square(s.yawRadius)+e.block*(square(e.blockZ)+.049)+
    e.gearbox*(square(e.gearZ)+.039)+crew*(square(.35)+square(s.crewZ)+.056)
  const loads={key:s.key??key,dryMass,moment,vertical,polar,crew,litres,tank:t}
  const out={loads,wheelbase:s.wheelbase}
  applyFuel(out,litres)
  return out
}

// Include the two strapped-in occupants at the actual seating stations.
// Yaw inertia uses the parallel-axis theorem about the loaded centre.
// Component weights, heights, polar radii and fuel flow are estimates.
export function weigh(key='standard',litres=18,crew=150){
  const e=installations[key]
  if(e.shell)return weighShell(key,e,Math.max(0,Math.min(litres,e.shell.tank.capacity)),crew)
  const body=e.body
  const dryMass=baseMass+e.block+e.gearbox+e.extras+crew+(body?.kg||0)
  const moment=baseZ+e.block*blockZ+e.gearbox*e.gearZ-e.extras*1.72-.077*crew+(body?body.kg*body.z:0)
  const vertical=baseY+e.block*blockY+.304*e.gearbox+e.extras*.26+.759*crew+dryMass*e.rideHeight+
    (body?body.kg*body.y:0)
  const polar=shellYaw+e.block*(square(blockZ)+.049)+e.gearbox*(square(e.gearZ)+.039)+
    e.extras*(square(1.72)+.14)+crew*(square(.35)+square(.077)+.056)+
    (body?body.kg*(square(body.z)+body.radius2):0)
  const loads={key,dryMass,moment,vertical,polar,crew,litres}
  const out={loads,wheelbase}
  applyFuel(out,litres)
  return out
}

export function applyFuel(c,litres){
  const {dryMass,moment,vertical,polar}=c.loads
  const t=c.loads.tank||tank
  const f=Math.max(0,Math.min(t.capacity,litres))*fuelKg
  const mass=c.mass=dryMass+f
  const z=c.cgZ=(moment+t.z*f)/mass
  c.frontShare=.5-z/(c.wheelbase||wheelbase)
  c.cgHeight=(vertical+t.y*f)/mass
  c.inertia=polar+f*(square(t.z)+.093)-mass*square(z)
}

// Integrate fuel use from positive engine work plus carburettor idle flow.
// The short special stages always start with sufficient petrol. Updating
// moments on the same tick as the solver makes replay independent of FPS.
export function consumeFuel(v,dt){
  const c=v.spec
  if(!c.loads||v.condition?.failure)return
  const power=Math.max(0,v.drive.kilowatts||0)
  v.litres=Math.max(0,v.litres-dt*(.94+.412*power)/3600)
  applyFuel(c,v.litres)
  const k=c.suspension,r=v.ride
  r.sprung=c.mass-2*(k.front.mass+k.rear.mass)
  r.share=(c.mass*c.frontShare-2*k.front.mass)/r.sprung
  r.offset=(.5-r.share)*c.wheelbase
}
