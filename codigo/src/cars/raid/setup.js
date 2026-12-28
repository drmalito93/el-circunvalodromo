import {weigh,applyFuel} from '../../mass.js'
import {utility} from '../../runningGear.js'

// Competition conversion, using the single cab and its original wheelbase.
// These are game estimates in kg and metres. Place the parts at their
// mounts, including each wheel separately in the polar moment. Remove the
// spare and carrier under the floor before loading the two upright wheels.
export const running={radius:.338,tyre:.215,track:1.482,halfWidth:.89}
export const spares={x:.33,y:1.092,z:1.19}
const conversion=[
  // kg, height, station (+aft), mean squared distance about that station
  [-122,.551,-1.686,.049], [126,.571,-1.658,.055], // 106-10 to K4M RS
  [11,.347,-.88,.18],                              // box and centre differential
  [-18.5,.319,1.79,.061],                          // stock pannier
  [-18,.821,-.14,.42],                             // bench, deadening, trim
  [15,.556,-1.871,.265],                           // guard, light bar and oil cooler
  [29,1.089,-.085,.637],                           // cell, harness bars and plates
  [14,1.114,.847,.56],                             // bed triangulation
  [10,.672,1.595,.353],                            // cradles, jack and ratchets
  [41,spares.y,spares.z,spares.x**2+.047],
  [17,running.radius,0,(2.675/2)**2+(running.track/2)**2+.046],
  [5,.646,0,2.25]                                  // extensions and flaps
]
export function weighRaid(litres=18,crew=150){
  const spec=weigh('pickup',litres,crew)
  const loads=spec.loads
  for(const [kg,y,z,radius2] of conversion){
    loads.dryMass+=kg
    loads.moment+=kg*z
    loads.vertical+=kg*y
    loads.polar+=kg*(z*z+radius2)
  }
  applyFuel(spec,loads.litres)
  return spec
}

// Long travel and a digressive damper allow the tyre to follow a rough
// surface. The rear helper leaf still picks up on hard compressions.
export const raidSuspension={
  ...utility,
  front:{mass:42.45,spring:32500,compression:1640,rebound:2910,bar:11250,centre:.139},
  rear:{mass:53.55,spring:29500,compression:1440,rebound:2470,bar:2650,centre:.327,
    helper:20500,friction:73},
  antiDive:.132,rollInertia:449,pitchInertia:1848,beamInertia:43.1,
  jounce:.142,droop:.161,camberGain:.81,compliance:.045,
  tyreRate:202000,tyreResponse:.294,trail:.028,scrubRadius:.031
}

// Renault's 1,598 cc 16V peak ratings. The rest of the curve and the
// longitudinal transmission are specific to this fictional conversion.
const rated=133*735.49875
export const raidSpec={
  ...weighRaid(),suspension:raidSuspension,raid:true,pickup:true,
  wheelRadius:running.radius,tyreWidth:running.tyre,track:running.track,
  halfWidth:running.halfWidth,halfLength:2.409,coldPressure:[1.95,2.03],
  idle:985,launchRise:2725,redline:7110,flywheelInertia:.1,wheelInertia:1.459,
  torque:[[0,48],[1000,91],[1800,119],[2400,134],[3450,151],[4400,160],
    [4900,159],[5500,155],[6100,151],[6400,145],[6750,rated*30/(6750*Math.PI)],
    [7110,124],[7500,103]],
  ratios:[40/12,37/17,37/23,34/27,1],reverse:41/12,finalDrive:45/9,
  efficiency:.796,gearEfficiency:[.836,.831,.827,.82,.814],clutchCapacity:232,
  shift:{full:6810,part:4930,down:3210,light:2140},
  driven:'4x4',centreDiff:{preload:32,drive:.36,coast:.12},
  differential:{preload:12,drive:.22,coast:.065},
  rearDiff:{preload:24,drive:.39,coast:.14},
  drag:.621,maxSteer:.517,steeringRatio:15.7,brake:9.33,brakeBias:.625,
  frontStiffness:60200,rearStiffness:54300,asphalt:.92,gravel:.742
}
