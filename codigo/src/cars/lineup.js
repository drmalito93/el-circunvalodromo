import {weigh} from '../mass.js'
import {coupe,swingAxle,utility} from '../runningGear.js'

// All hard points are metres about the axle midpoint. The crew and 18 L
// of stage petrol come from weigh(). Road and competition paint share the
// same running gear and timing class for each of the three bodies.
const pair=(x,y,z)=>[[-x,y,z],[x,y,z]]
const watts=(w,rpm)=>w*30/(Math.PI*rpm)
function model(id,name,trim,era,engine,engineCode,power,layout,lights,rearLights,finishes,dynamics,sound,hood,chase){
  const key=dynamics.loads.key
  const liveries=finishes.map(e=>({...e,family:key,model:name,headlights:key==='eleven'&&!e.roadTrim?
    [...lights,...pair(.57,.34,-1.892)]:lights}))
  const livery=liveries[0]
  return {id,name,trim,era,engine,engineCode,power,layout,gears:dynamics.ratios.length+'-speed',
    weight:Math.round(dynamics.mass)+' kg',liveries,livery,number:livery.number,headlights:lights,rearLights,
    // Selective yellow bulbs, as fitted to the surviving Sport. Four lamps
    // side by side share one veil of glare, so each adds less.
    lampGlow:key==='sport'?{colour:0xffb21c,strength:.42}:key==='eleven'?{colour:0xffe6ae,strength:.6}:{colour:0xffeccb,strength:.85},
    dynamics,sound,hood,chase,pickup:!!dynamics.pickup,rearEngine:!!dynamics.rearEngine,
    exterior:(e=livery)=>import('./dacia1300/exterior.js').then(m=>m.createExterior(e)),
    cockpit:(e=livery)=>import('./dacia1300/cockpit.js').then(m=>m.createCockpit(e))}
}

// 1988, long doors and the later five-speed option. Peak figures follow
// the 65 PS / 100 Nm specification. Intermediate torques are estimates.
export const sport=model('1410-sport','Dacia 1410 Sport','1410 Sport','1988','1,397 cc','1.4 · Sport','65 PS','FWD',
  [...pair(.61,.639,-1.883),...pair(.439,.639,-1.9)],
  {stop:[.612,.631,2.054],tail:[.45,.631,2.068],reverse:[.441,.726,2.069]},[
    {id:'galben',name:'Galben',number:'88',year:1988,colour:'#ffce21',accent:'#262522',roadTrim:true,registration:'1-AG-1410'},
    {id:'brasov',name:'Brașov',number:'14',colour:'#ece9d9',accent:'#1e5197',registration:'2-BV-1414'},
    {id:'sprint',name:'Sprint',number:'25',colour:'#d72918',accent:'#242225',registration:'1-IL-2525'}
  ],{
    ...weigh('sport'),suspension:coupe,track:1.312,wheelRadius:.286,tyreWidth:.165,
    halfWidth:.809,halfLength:2.075,driven:'front',
    // The first release used the saloon's 2,440 mm between the hubs.
    timingClass:'1410-sport-2240',
    ratios:[42/11,38/17,34/23,29/28,31/36],finalDrive:34/9,reverse:40/13,
    idle:900,redline:5920,launchRise:2240,
    torque:[[0,43],[1200,75],[2100,91],[3300,100],[4300,95.3],[5100,88.9],
      [5500,watts(65*735.49875,5500)],[5900,72],[6450,49]],
    flywheelInertia:.108,wheelInertia:.85,efficiency:.795,gearEfficiency:[.887,.862,.84,.817,.795],
    clutchCapacity:151,shift:{full:5430,part:4380,down:2630,light:1900},
    drag:.399,maxSteer:.54,steeringRatio:18.4,brake:8.97,frontStiffness:49300,rearStiffness:41300,
    asphalt:.931,gravel:.668
  },{cylinders:4,exhaustHz:475,warmth:1.105},{eye:[0,1.135,-.61],tilt:.081},{height:1.758,distance:6.62})

// 1971 1100 S. The related Weber 688-09 is rated at 60 gross but
// 53 PS DIN installed. Use that as a proxy at the flywheel and apply
// gearbox losses separately. The FRAS 8:33 option gives a longer final.
export const eleven=model('1100-s','Dacia 1100 S','1100 S','1971','1,108 cc','688-09 · Weber','53 PS','RWD',
  [...pair(.521,.623,-1.805),...pair(.246,.603,-1.82)],
  {stop:[.538,.759,1.965],tail:[.482,.758,1.97],reverse:[.522,.319,2.022]},[
    {id:'canar',name:'Portocaliu',number:'71',year:1971,colour:'#e46221',accent:'#181b21',roadTrim:true,registration:'1-AG-1100'},
    {id:'argedava',name:'Argedava',number:'16',colour:'#166399',accent:'#faf4dd',registration:'1-B-1611'},
    {id:'vultur',name:'Vulturul',number:'33',colour:'#f4ecd8',accent:'#c81911',registration:'2-PH-3300'}
  ],{
    ...weigh('eleven'),suspension:swingAxle,track:1.238,wheelRadius:.289,tyreWidth:.145,
    halfWidth:.745,halfLength:2.01,driven:'rear',rearEngine:true,rearDiscs:true,coldPressure:[1.55,1.91],
    timingClass:'1100-s-din',ratios:[3.61,2.25,1.48,1.03],finalDrive:33/8,reverse:3.08,
    idle:960,redline:6210,launchRise:2430,
    torque:[[0,37],[1200,56],[2140,73.5],[3000,81],[3850,78.5],[4560,75],[5000,71.5],
      [5375,69.1],[5500,watts(53*735.49875,5500)],[5700,64.9],[6000,58],[6500,43]],
    flywheelInertia:.102,wheelInertia:.696,efficiency:.85,gearEfficiency:[.873,.854,.842,.85],
    clutchCapacity:128,shift:{full:5560,part:4310,down:2670,light:1960},
    drag:.446,maxSteer:.562,steeringRatio:17.2,brake:8.99,brakeBias:.552,
    frontStiffness:33600,rearStiffness:48400,asphalt:.903,gravel:.664
  },{cylinders:4,exhaustHz:495,warmth:.987,rearEngine:true},{eye:[0,1.131,-.7],tilt:.089},{height:1.823,distance:6.485})

// Single cab, 106-10 petrol, 51 C box, 9x41 final drive, 175 R14 C.
// In normal use the propshaft turns the rear axle. The rally driver
// engages the front coupling on slippery ground at low speed.
export const pickup=model('1304-4x4','Dacia 1304 Papuc','1304 4×4','2002','1,557 cc','106-10 · 51 C','68 PS','4×4',
  pair(.517,.72,-2.097),
  {stop:[.721,.882,2.327],tail:[.721,.627,2.327],reverse:[.721,.792,2.327]},[
    {id:'molid',name:'Verde forestier',number:'02',year:2002,colour:'#285845',accent:'#efe8d2',roadTrim:true,registration:'AG 04 UAP'},
    {id:'asistenta',name:'Asistență',number:'44',colour:'#ec5420',accent:'#faf2d9',registration:'BV 44 RAL'},
    {id:'bucegi',name:'Bucegi',number:'52',colour:'#e8ebdf',accent:'#123d79',registration:'PH 52 MTN'}
  ],{
    ...weigh('pickup'),suspension:utility,track:1.327,wheelRadius:.315,tyreWidth:.175,
    halfWidth:.818,halfLength:2.383,driven:'4x4',pickup:true,coldPressure:[2.15,2.25],
    ratios:[42/11,38/17,34/23,29/28,29/38],finalDrive:41/9,reverse:40/13,
    idle:825,redline:5500,launchRise:1770,
    torque:[[0,63],[1000,90],[1600,105],[2500,115],[3400,112],[4300,105],[5000,watts(50000,5000)],[5500,82],[6000,54]],
    flywheelInertia:.125,wheelInertia:1.178,efficiency:.78,gearEfficiency:[.856,.838,.816,.802,.78],
    clutchCapacity:179,shift:{full:5030,part:3760,down:2290,light:1670},
    drag:.562,maxSteer:.522,steeringRatio:19.1,brake:8.37,brakeBias:.648,
    frontStiffness:52300,rearStiffness:45700,asphalt:.881,gravel:.701
  },{cylinders:4,exhaustHz:363,warmth:1.205},{eye:[0,1.25,-.85],tilt:.096},{height:2.01,distance:7.356})
