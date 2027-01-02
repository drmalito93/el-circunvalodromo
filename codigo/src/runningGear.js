import {clamp} from './stages.js'

// Rates at the wheel, in SI units. The Dacia has an independent wishbone
// front end and a rigid, non-driven rear axle with trailing links. These
// are game setups, chosen by ride frequency, stance and axle balance.
export const touring={
  front:{mass:31.2,spring:21000,compression:956,rebound:1750,bar:6950,centre:.094},
  rear: {mass:28.7,spring:14600,compression:722,rebound:1420,bar:1190,centre:.196},
  rollInertia:293,pitchInertia:991,tyreRate:161000,
  jounce:.075,droop:.093,antiDive:.123,beamInertia:19.2,
  trail:.025,scrubRadius:.029,camberGain:.81,compliance:.058,tyreResponse:.298
}
// The Break carries most of its added load behind the back seats. The
// firmer rear coils and longer dampers keep the laden ride frequencies
// close to the saloon's while the roof and hatch add roll/pitch inertia.
export const estate={
  ...touring,
  rear:{...touring.rear,mass:29.3,spring:17300,compression:836,rebound:1650,bar:1370},
  rollInertia:324,pitchInertia:1137,beamInertia:19.7,droop:.103
}
export const tarmac={
  ...touring,
  front:{mass:32.7,spring:25300,compression:1190,rebound:2220,bar:8560,centre:.082},
  rear: {mass:29.3,spring:18900,compression:917,rebound:1620,bar:3240,centre:.19},
  rollInertia:282,pitchInertia:1021,tyreRate:177000,
  jounce:.061,droop:.084,antiDive:.16,beamInertia:20.1,
  trail:.028,scrubRadius:.034,camberGain:.95,compliance:.044,tyreResponse:.266
}
export const roughRoad={
  ...tarmac,
  front:{mass:32.9,spring:22900,compression:1230,rebound:2020,bar:6380,centre:.106},
  rear: {mass:29.6,spring:16500,compression:977,rebound:1580,bar:2680,centre:.21},
  jounce:.094,droop:.103,tyreRate:169000,tyreResponse:.27
}
export const coupe={
  ...tarmac,
  front:{mass:31.6,spring:23300,compression:1080,rebound:1960,bar:7770,centre:.086},
  rear:{mass:28.6,spring:16800,compression:825,rebound:1530,bar:2220,centre:.184},
  rollInertia:266,pitchInertia:925,tyreRate:168000,beamInertia:19,
  jounce:.062,droop:.081,tyreResponse:.272,compliance:.051
}
// Rear half-shafts pivot inboard on the 1100. As the wheel rises the
// outer end of its shaft rises too, changing camber on that side only.
export const swingAxle={
  ...touring,
  front:{mass:25.8,spring:14600,compression:697,rebound:1305,bar:5660,centre:.097},
  rear:{mass:27.3,spring:20700,compression:915,rebound:1700,bar:0,centre:.298},
  swingLength:.521,rearStatic:.022,camberGain:.72,trail:.028,scrubRadius:.023,
  rollInertia:229,pitchInertia:817,tyreRate:149000,jounce:.074,droop:.072,
  antiDive:.077,tyreResponse:.282,compliance:.068
}
// Renault 4: long-travel torsion bars, wishbones in front and independent
// trailing arms behind. Soft and tall, it leans well before it slides.
export const trailingArms={
  ...touring,
  front:{mass:28,spring:14500,compression:800,rebound:1560,bar:6300,centre:.09},
  rear:{mass:24,spring:12500,compression:700,rebound:1400,bar:2600,centre:.12},
  rollInertia:245,pitchInertia:845,tyreRate:158000,jounce:.095,droop:.115,antiDive:.09,
  compliance:.062,tyreResponse:.29
}
// Small front-wheel drive cars with struts in front and a torsion beam, whose
// twist works as a rear bar.
export const compact={
  ...touring,
  front:{mass:30.5,spring:19800,compression:1010,rebound:1880,bar:6200,centre:.09},
  rear:{mass:25.5,spring:16800,compression:840,rebound:1580,bar:3900,centre:.16},
  rollInertia:300,pitchInertia:1060,tyreRate:172000,jounce:.078,droop:.092,antiDive:.13,beamInertia:12,
  camberGain:.72,compliance:.05,tyreResponse:.262
}
// Short, hard springs on the struts of a small car, with thicker bars, and less
// travel left.
export const lowered={
  ...compact,
  front:{mass:30.5,spring:30500,compression:1480,rebound:2720,bar:9800,centre:.06},
  rear:{mass:25.5,spring:25500,compression:1230,rebound:2290,bar:7600,centre:.12},
  jounce:.052,droop:.066,tyreRate:184000,camberGain:.86,compliance:.043,tyreResponse:.235
}
export const bogotaRigid={
  ...compact,
  front:{mass:32,spring:20600,compression:1010,rebound:1870,bar:6900,centre:.085},
  rear:{mass:27,spring:16900,compression:830,rebound:1560,bar:3300,centre:.17}
}
// Leone four-wheel drive: struts in front, semi-trailing arms on torsion bars
// behind. Soft and long in travel, with little roll stiffness.
export const leoneArms={
  ...trailingArms,
  front:{mass:33,spring:19500,compression:980,rebound:1820,bar:6400,centre:.09},
  rear:{mass:30,spring:18800,compression:900,rebound:1690,bar:2600,centre:.13},
  rollInertia:305,pitchInertia:1090,tyreRate:176000,jounce:.09,droop:.105
}
// Rear-wheel drive. Wishbones at the four corners of the MX-5, semi-trailing
// arms behind the 2002 and the W123. The Mercedes is the soft, heavy one.
export const roadster={
  ...touring,
  front:{mass:29,spring:23600,compression:1130,rebound:2080,bar:7400,centre:.06},
  rear:{mass:29,spring:18800,compression:930,rebound:1730,bar:1500,centre:.09},
  rollInertia:252,pitchInertia:960,tyreRate:178000,jounce:.068,droop:.085,antiDive:.1,beamInertia:12,
  camberGain:.95,compliance:.044,tyreResponse:.25
}
export const semiTrailing={
  ...touring,
  front:{mass:31,spring:20800,compression:1010,rebound:1880,bar:8800,centre:.08},
  rear:{mass:32,spring:17600,compression:860,rebound:1620,bar:400,centre:.11},
  rollInertia:287,pitchInertia:1060,tyreRate:166000,jounce:.08,droop:.095,antiDive:.1,beamInertia:14,tyreResponse:.26
}
export const executive={
  ...touring,
  front:{mass:40,spring:26800,compression:1390,rebound:2560,bar:11200,centre:.085},
  rear:{mass:43,spring:26200,compression:1310,rebound:2440,bar:2100,centre:.13},
  rollInertia:505,pitchInertia:2080,tyreRate:196000,jounce:.09,droop:.105,antiDive:.18,beamInertia:19,
  compliance:.062,tyreResponse:.3
}
// Dart, that is Aspen: soft isolated front end on transverse torsion bars and
// a live rear axle on leaf springs. Long, heavy and in no hurry.
export const boulevard={
  ...executive,
  front:{mass:43,spring:25500,compression:1330,rebound:2380,bar:11800,centre:.08},
  rear:{mass:58,spring:25800,compression:1240,rebound:2280,bar:500,centre:.25,friction:85},
  rollInertia:545,pitchInertia:2380,tyreRate:192000,jounce:.095,droop:.11,antiDive:.12,beamInertia:33,
  camberGain:.7,compliance:.068,tyreResponse:.325
}
// Captiva Sport: tall and heavy on independent suspension all round, with
// thick bars against the lean.
export const crossover={
  ...touring,
  front:{mass:46,spring:30500,compression:1600,rebound:2920,bar:15500,centre:.1},
  rear:{mass:43,spring:28000,compression:1430,rebound:2640,bar:7200,centre:.13},
  rollInertia:640,pitchInertia:2380,tyreRate:236000,jounce:.095,droop:.11,antiDive:.15,beamInertia:20,
  camberGain:.78,compliance:.056,tyreResponse:.3
}
// Duster 4x4: struts in front and a multi-link axle behind, long in travel and
// soft enough for the dirt roads of the hills.
export const duster={
  ...crossover,
  front:{mass:42,spring:25500,compression:1330,rebound:2440,bar:12200,centre:.1},
  rear:{mass:40,spring:23500,compression:1190,rebound:2200,bar:5600,centre:.13},
  rollInertia:510,pitchInertia:1890,tyreRate:212000,jounce:.105,droop:.12,tyreResponse:.31
}
// Corolla Cross: struts in front and a twist beam behind, as in the Corolla but
// taller, and firmer than a minivan.
export const tallHatch={
  ...touring,
  front:{mass:39,spring:27200,compression:1440,rebound:2640,bar:13400,centre:.09},
  rear:{mass:36,spring:24200,compression:1230,rebound:2290,bar:6200,centre:.15},
  rollInertia:510,pitchInertia:1910,tyreRate:216000,jounce:.088,droop:.1,antiDive:.14,beamInertia:17,
  camberGain:.76,compliance:.052,tyreResponse:.275
}
// Carens: struts in front and a twist beam behind, sprung for seven seats.
export const minivan={
  ...touring,
  front:{mass:39,spring:26800,compression:1390,rebound:2540,bar:12200,centre:.095},
  rear:{mass:35,spring:24600,compression:1230,rebound:2290,bar:5600,centre:.15},
  rollInertia:520,pitchInertia:2060,tyreRate:208000,jounce:.085,droop:.1,antiDive:.14,beamInertia:17,
  camberGain:.74,compliance:.053,tyreResponse:.285
}
// Hilux: wishbones in front and a live axle on long leaves, stiff enough for a
// tonne in the bed, so the empty tail skips a little.
export const pickup4x4={
  ...touring,
  front:{mass:58,spring:38500,compression:1950,rebound:3450,bar:17500,centre:.12},
  rear:{mass:98,spring:41500,compression:1700,rebound:3000,bar:0,centre:.33,friction:190},
  rollInertia:860,pitchInertia:3900,tyreRate:262000,jounce:.11,droop:.13,beamInertia:52,
  antiDive:.1,tyreResponse:.35,camberGain:.72,compliance:.06
}
// Prado: double wishbones in front and a rigid axle on coils behind. Soft and
// tall, for bad roads.
export const landCruiser={
  ...touring,
  front:{mass:62,spring:39500,compression:2150,rebound:3750,bar:21000,centre:.13},
  rear:{mass:88,spring:43500,compression:2050,rebound:3600,bar:9500,centre:.33},
  rollInertia:905,pitchInertia:3450,tyreRate:268000,jounce:.115,droop:.13,antiDive:.13,beamInertia:46,
  camberGain:.7,compliance:.06,tyreResponse:.35
}
// Land Cruiser 78: a rigid axle on coils and long arms in front, and another on
// eleven leaves behind. High, heavy and firm when it is empty.
export const troopCarrier={
  ...touring,
  front:{mass:92,spring:39000,compression:2200,rebound:3800,bar:17500,centre:.25},
  rear:{mass:98,spring:46500,compression:2050,rebound:3600,bar:3500,centre:.38,friction:140},
  rollInertia:960,pitchInertia:3750,tyreRate:262000,jounce:.115,droop:.14,antiDive:.09,beamInertia:52,
  camberGain:.3,compliance:.066,tyreResponse:.38
}
// El Palomo: the short chassis on leaves at both ends, flattened to sit low, with
// wide tyres. Firmer and with less travel than the makers meant.
export const palomo={
  ...touring,
  front:{mass:88,spring:43000,compression:2750,rebound:4500,bar:16000,centre:.17},
  rear:{mass:92,spring:42500,compression:2500,rebound:4150,bar:3000,centre:.25,friction:130},
  rollInertia:700,pitchInertia:2350,tyreRate:285000,jounce:.075,droop:.085,antiDive:.06,beamInertia:48,
  camberGain:.3,compliance:.055,tyreResponse:.30
}
// Niva: wishbones in front and a rigid axle on coils and five links behind. Light,
// short and soft, with the long travel of an off-roader.
export const niva={
  ...touring,
  front:{mass:40,spring:22500,compression:1210,rebound:2160,bar:9800,centre:.11},
  rear:{mass:66,spring:22000,compression:1130,rebound:2020,bar:0,centre:.30,friction:60},
  rollInertia:385,pitchInertia:1250,tyreRate:196000,jounce:.11,droop:.13,antiDive:.1,beamInertia:30,
  camberGain:.68,compliance:.062,tyreResponse:.33
}
// Short, tall and heavy, on two rigid axles with leaf springs.
export const offroader={
  ...touring,
  front:{mass:62,spring:35500,compression:2050,rebound:3300,bar:11500,centre:.22},
  rear:{mass:64,spring:37500,compression:1950,rebound:3200,bar:0,centre:.27,friction:130},
  rollInertia:560,pitchInertia:1490,tyreRate:232000,jounce:.105,droop:.125,beamInertia:38,
  antiDive:.06,tyreResponse:.36,trail:.032,scrubRadius:.04,camberGain:.3,compliance:.066
}
// Sprinter: struts on a cross leaf in front, and a rigid axle on long leaves
// behind. As stiff as a van must be, but a ton lighter than the buseta.
export const van={
  ...touring,
  front:{mass:58,spring:45500,compression:2350,rebound:4100,bar:21000,centre:.10},
  rear:{mass:78,spring:51000,compression:2250,rebound:3950,bar:3500,centre:.27,friction:150},
  rollInertia:1180,pitchInertia:5200,tyreRate:305000,jounce:.09,droop:.10,antiDive:.1,beamInertia:52,
  camberGain:.6,compliance:.06,tyreResponse:.36
}
// The tow truck with a car on its bed: rigid axles on long leaf packs, stiff
// springs for the load and twin tyres behind.
export const hauler={
  ...touring,
  front:{mass:125,spring:98000,compression:4300,rebound:7100,bar:14000,centre:.3},
  rear:{mass:215,spring:146000,compression:7000,rebound:11800,bar:0,centre:.36,friction:420},
  rollInertia:3300,pitchInertia:12600,tyreRate:640000,jounce:.095,droop:.11,beamInertia:165,
  antiDive:.05,tyreResponse:.46,trail:.036,scrubRadius:.045,camberGain:.2,compliance:.07
}
// The buseta: a truck chassis under a tall saloon, softer than the tow truck
// and with a long tail behind the axle.
export const omnibus={
  ...hauler,
  front:{mass:88,spring:66000,compression:3150,rebound:5200,bar:11500,centre:.27},
  rear:{mass:175,spring:92000,compression:4500,rebound:7600,bar:5200,centre:.36,friction:360},
  rollInertia:2700,pitchInertia:10400,tyreRate:470000,jounce:.10,droop:.11,beamInertia:120
}
// The blue bus on the NQR chassis: more than half again the weight of the
// buseta, tuned to about the same frequency and damping, with a longer tail.
export const midibus={
  ...hauler,
  front:{mass:130,spring:93000,compression:4400,rebound:7300,bar:16500,centre:.29},
  rear:{mass:245,spring:133000,compression:6500,rebound:11000,bar:7600,centre:.38,friction:480},
  rollInertia:4500,pitchInertia:20500,tyreRate:650000,jounce:.10,droop:.11,beamInertia:190
}
// The hybrid Volvo on its air bellows, two in front and four behind, softer for
// its weight than the leaves of the small bus.
export const airbus={
  ...hauler,
  front:{mass:250,spring:158000,compression:12500,rebound:20000,bar:52000,centre:.42},
  rear:{mass:480,spring:262000,compression:19000,rebound:30000,bar:30000,centre:.50,friction:150},
  rollInertia:13500,pitchInertia:122000,tyreRate:1050000,jounce:.10,droop:.11,beamInertia:430
}
// The International 4300 with its body for soft drinks: twice the weight of the
// tow truck on stiffer leaves, tuned to about the same frequency and damping.
export const delivery={
  ...hauler,
  front:{mass:230,spring:152000,compression:6300,rebound:10400,bar:27000,centre:.38},
  rear:{mass:390,spring:236000,compression:12200,rebound:20500,bar:0,centre:.46,friction:640},
  rollInertia:6900,pitchInertia:26500,tyreRate:920000,beamInertia:310
}
// The C70 dump truck: the heaviest axles of all, sprung for a full bed, so it
// rides hard with an empty one.
export const tipper={
  ...hauler,
  front:{mass:165,spring:112000,compression:5000,rebound:8300,bar:16000,centre:.32},
  rear:{mass:330,spring:175000,compression:8300,rebound:13800,bar:0,centre:.42,friction:480},
  rollInertia:3500,pitchInertia:11800,tyreRate:760000,jounce:.095,droop:.11,beamInertia:230
}
// Reinforced front and live rear with a pair of longitudinal leaf packs.
// The helper leaves pick up progressively beyond 45 mm bump travel.
export const utility={
  ...touring,
  front:{mass:38.2,spring:26700,compression:1250,rebound:2060,bar:8680,centre:.126},
  rear:{mass:49.3,spring:31300,compression:1130,rebound:1940,bar:0,centre:.302,
    helper:17800,friction:118},
  rollInertia:391,pitchInertia:1653,tyreRate:213000,jounce:.114,droop:.136,beamInertia:30.3,
  antiDive:.094,tyreResponse:.328,trail:.031,scrubRadius:.038,camberGain:.74,compliance:.06
}

// Coordinates relative to the tangent plane at the centre of the wheelbase,
// positive up. Body modes are integrated about the sprung centre of mass.
// The assembly starts in equilibrium, so spring forces are increments over
// static preload. No separate weight transfer multiplier is applied to tyres.
export function rideState(c){
  const k=c.suspension||touring
  const sprung=c.mass-2*(k.front.mass+k.rear.mass)
  const share=(c.mass*c.frontShare-2*k.front.mass)/sprung
  return {sprung,share,offset:(.5-share)*c.wheelbase,
    height:0,velocity:0,roll:0,pitch:0,ax:0,ay:0,base:0,
    beamRatio:k.swingLength?1:k.rear.mass*c.track*c.track*.5/k.beamInertia}
}

// Progressive rubber bump stops and the much softer extension stops.
// Damper bleed flattens the curve beyond the low-speed piston regime.
export function supportForce(travel,velocity,axle,k){
  const knee=.155,rate=velocity>0?axle.compression:axle.rebound
  const bleed=Math.abs(velocity)/(1+Math.abs(velocity)/knee)
  const damper=rate*(.61*velocity+.69*Math.sign(velocity)*bleed)
  const stop=Math.max(0,travel-k.jounce),limit=Math.min(0,travel+k.droop)
  const leaf=axle.helper?axle.helper*Math.max(0,travel-.045)+axle.friction*Math.tanh(velocity*27):0
  return axle.spring*travel+damper+stop*(58000+stop*3100000)+limit*(83700-limit*2400000)+leaf
}

const tyreRate=(t,k)=>k.tyreRate*(.54+.46*t.pressureRatio)
const wheelLoss=t=>(t.flat||0)*(.047+.004*Math.cos(t.spin*2))
  +(t.rim||0)*.012*(1-Math.cos(t.spin))+.038*(t.armLoss||0)**3

// Place a newly aligned car on its four contact patches before the first
// frame. At rest the only load above static preload is a diagonal pair
// opposed by the other diagonal. Solve that twist using the compliance
// of the tyre, spring and anti-roll bar, leaving a plane under the body.
export function settleRide(v,p){
  const c=v.spec,k=c.suspension||touring,r=v.ride
  const hubs=v.wheelDrop
  const compliance=v.tyres.map((t,i)=>{
    const axle=t.front?k.front:k.rear
    hubs[i]=t.road-wheelLoss(t)
    return 1/tyreRate(t,k)+1/(axle.spring+2*axle.bar)
  })
  const twist=(hubs[0]+hubs[3]-hubs[1]-hubs[2])/compliance.reduce((a,b)=>a+b)
  const body=v.tyres.map((t,i)=>{
    const load=i===0||i===3?twist:-twist
    const mount=hubs[i]-load*compliance[i]
    hubs[i]-=load/tyreRate(t,k)
    t.spring=mount
    t.compression=hubs[i]-mount
    t.restLoad=.5*c.mass*9.81*(t.front?c.frontShare:1-c.frontShare)
    t.vertical=t.peakLoad=t.restLoad+load
    return mount
  })
  const front=(body[0]+body[2])*.5,rear=(body[1]+body[3])*.5
  v.heave=(front+rear)*.5
  r.height=front*r.share+rear*(1-r.share)
  v.pitch=r.pitch=(front-rear)/c.wheelbase
  v.roll=r.roll=(body[0]-body[2])/c.track
  // Match the zero-speed road-frame accelerations returned by tyreForces.
  v.ax=r.ax=-9.81*p.slope
  v.ay=r.ay=-9.81*p.bank
  alignWheels(v,k)
}

function alignWheels(v,k){
  const r=v.ride
  const beamTilt=Math.atan2(v.wheelDrop[3]-v.wheelDrop[1],v.spec.track)
  for(const t of v.tyres){
    t.normal=t.vertical/t.restLoad
    const rear=k.swingLength?
      -r.roll+t.side*(k.rearStatic+Math.asin(clamp(t.compression/k.swingLength,-.29,.29))):beamTilt
    t.camber=(t.front?clamp(-r.roll+t.side*k.camberGain*t.compression,-.19,.19):rear)+(t.bent||0)
    t.lastRoad=t.road
  }
}

// Solve the seven vertical degrees of freedom together. Ground forces can
// only push a tyre. A wheel which leaves the ground still spins and the
// damper slows its extension until it touches down again.
export function solveRide(v,p,dt){
  if(!(dt>0))return
  const c=v.spec,k=c.suspension||touring,r=v.ride
  const wheels=v.tyres,hubs=v.wheelDrop
  const n=4,h=dt/n,L=c.wheelbase,B=c.track
  const down=c.mass*9.81
  const verticalSpeed=v.u*Math.cos(v.yaw)-v.v*Math.sin(v.yaw)
  const grade=!v.field&&v.track.points?(v.track.sample(v.s+1).slope-v.track.sample(v.s-1).slope)*.5:0
  r.base=clamp(grade*verticalSpeed*verticalSpeed,-21,23)
  const bankAccel=9.81*(p.bank*Math.cos(v.yaw)-p.slope*Math.sin(v.yaw))
  const slopeAccel=9.81*(p.slope*Math.cos(v.yaw)+p.bank*Math.sin(v.yaw))
  const lateral=r.ay+bankAccel,longitudinal=r.ax+slopeAccel
  const corner=c.mass*lateral,braking=c.mass*longitudinal*c.cgHeight
  const rollCentre=c.frontShare*k.front.centre+(1-c.frontShare)*k.rear.centre
  const rollMoment=-corner*(c.cgHeight-rollCentre)
  const pitchMoment=braking*(1-k.antiDive)
  for(const t of wheels){
    const axle=t.front?k.front:k.rear
    const weight=t.front?c.frontShare:1-c.frontShare
    t.restLoad=.5*weight*down
    t.lever=L*(t.front?1-r.share:-r.share)
    t.geometric=-corner*t.side*weight*axle.centre/B+(t.front?-1:1)*.5*k.antiDive*braking/L
    t.bedRate=(t.road-t.lastRoad)/dt
    t.vertical=0
    t.peakLoad=0
  }
  for(let j=1;j<=n;j++){
    // The pair of arms on an anti-roll bar see relative wheel travel,
    // including the movement of the chassis mounts above them.
    for(let i=0;i<4;i++){
      const t=wheels[i]
      t.spring=r.height+r.pitch*t.lever-r.roll*t.arm
      t.damper=r.velocity+v.pitchRate*t.lever-v.rollRate*t.arm
      t.compression=hubs[i]-t.spring
      t.stroke=t.velocity-t.damper
    }
    let lift=0,pitch=pitchMoment
    for(let i=0;i<4;i++){
      const t=wheels[i],a=t.front?k.front:k.rear
      const torsion=a.bar*(t.compression-wheels[i^2].compression)
      const force=supportForce(t.compression,t.stroke*(1-.81*(t.damperLoss||0)),a,k)+torsion
      lift+=force
      t.linkForce=force
      pitch+=t.lever*force
      const height=t.lastRoad+t.bedRate*h*j-wheelLoss(t)
      const reaction=t.restLoad+(height-hubs[i])*tyreRate(t,k)
      const load=reaction<=0?0:Math.max(0,reaction+clamp((t.bedRate-t.velocity)*287,-1020,1020))
      t.vertical+=load/n
      t.peakLoad=Math.max(t.peakLoad,load)
      t.acceleration=(load-t.restLoad-force-t.geometric)/a.mass-r.base
    }
    // Pair each left/right contribution so identical tyres stay exactly aligned.
    const roll=rollMoment+.5*B*((wheels[0].linkForce-wheels[2].linkForce)+(wheels[1].linkForce-wheels[3].linkForce))
    r.velocity+=h*(lift/r.sprung-r.base)
    r.height+=h*r.velocity
    v.rollRate+=h*roll/k.rollInertia
    v.pitchRate+=h*pitch/k.pitchInertia
    r.roll+=h*v.rollRate
    r.pitch+=h*v.pitchRate
    // Resolve the common vertical acceleration and the angular acceleration
    // of the rear beam separately. The mass between its hubs matters.
    const left=wheels[1],right=wheels[3]
    const beam=.5*(left.acceleration-right.acceleration)*(r.beamRatio-1)
    left.acceleration+=beam
    right.acceleration-=beam
    for(let i=0;i<4;i++){
      const t=wheels[i]
      t.velocity+=h*t.acceleration
      hubs[i]+=h*t.velocity
    }
  }
  alignWheels(v,k)
  // Keep the low-frequency attitude and short impacts separately available
  // to cameras. Their sum is exactly the integrated body orientation.
  const blend=1-Math.exp(-dt*8.6)
  v.roll+=(r.roll-v.roll)*blend
  v.pitch+=(r.pitch-v.pitch)*blend
  v.kickRoll=r.roll-v.roll
  v.kickPitch=r.pitch-v.pitch
  v.heave=r.height+r.offset*r.pitch
  v.shake=clamp(r.velocity-(v.field?.referenceRate||0),-2.95,2.95)
}
