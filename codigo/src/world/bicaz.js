import {mix,smooth,noise} from './core.js'

// Axis of the river, measured in metres along the stage. Heights come
// from the grade of the valley, independent of the camber on the road.
// The upstream channel enters from the side valley after the hairpins.
export function riverCourse(track){
  const [a,b]=track.bridge
  const centre=(a+b)*.5
  const path=[]
  let last=Infinity
  function section(s,d,y){
    // Keep an unbroken fall even across a short uphill patch of pavement.
    last=Math.min(last-.019,track.sample(s).y-y)
    path.push([s,d,last])
  }
  section(1080,112,0)
  section(1087,75,.38)
  section(1097,54,.59)
  section(1118,36,1.08)
  section(1140,22,1.97)
  function reach(s,side){
    const trench=smooth(1380,1450,s)*(1-smooth(1750,1830,s))+
      smooth(2030,2130,s)*(1-smooth(2640,2700,s))
    const elbow=smooth(.008,.028,Math.abs(track.sample(s).curvature))
    const d=mix(13.45,10.06,trench)+
      (noise(s*.019,42)-.5)*(5.7-trench*3.7)+1.8*noise(s*.055,2)-.76*elbow
    const h=1.47+.86*noise(s*.016,4.81)+.49*noise(s*.039,.32)
    section(s,side*d,h+.49*smooth(1802,1901,s)*(1-smooth(2014,2150,s)))
  }
  for(let s=1157;s<1902;s+=12)reach(s,1)
  section(1916,13.8,2.77)
  section(1931,12.7,2.91)
  section(1943,11.1,3.14)
  section(centre-6,7.6,3.28)
  section(centre,0,3.31)
  section(centre+6,-7.2,3.35)
  section(1974,-11.6,3.25)
  section(1987,-14.5,2.96)
  section(2001,-15.5,2.7)
  for(let s=2014;s<2902;s+=13)reach(s,-1)
  section(2921,-18,2.27)
  section(2948,-26,2.63)
  section(2966,-41,3.14)
  section(2983,-60,3.51)
  section(2999,-94,4.05)
  section(3005,-146,4.72)
  return path
}

// Separate outcrops, some reaching down to the road and others across
// the river. Leave windows between buttresses to admit sky and sunlight.
// start, end, bank, baseline distance from centre, relief, outward batter.
export const outcrops=[
  [87,187,-1,7.9,27,.56],[197,320,-1,6.1,48,.46],
  [235,324,1,13.1,20,.61],[313,423,-1,5.04,59,.52],[316,419,1,5.18,49,.46],
  [411,512,1,6.3,25,.45],[449,548,-1,26,22,.58],
  [1033,1165,-1,6.35,28,.53],[1136,1371,-1,9.3,68,.4],
  [1236,1480,1,32,62,.45],[1340,1456,-1,5.65,79,.24],
  [1422,1630,-1,4.96,53,.28],[1441,1724,1,18.8,93,.25],
  [1592,1764,-1,5.85,72,.19],[1742,1896,-1,8.2,41,.44],
  [1694,1923,1,24.3,41,.48],[1906,2017,1,30.1,40,.51],
  [1925,2133,-1,25,69,.31],[1991,2108,1,8.2,53,.28],
  [2070,2238,1,5.72,79,.31],[2110,2352,-1,18.6,72,.28],
  [2197,2430,1,4.97,85,.26],[2325,2643,-1,20.1,91,.29],
  [2390,2575,1,5.35,82,.29],[2548,2678,1,6.6,53,.37],
  [2633,2832,-1,27.5,57,.48],[2727,2887,1,10.6,44,.4],
  [2840,2987,1,13.5,33,.52]
]
export function rim(s,face){
  const [a,b,k,d,h]=face
  const wedge=smooth(0,Math.min(33,(b-a)*.31),Math.min(s-a,b-s))
  const profile=.5+.61*noise(s*.024,k*4)+.27*(noise(s*.085,k)-.5)
  return h*profile*mix(.055,1,wedge)
}
export function toe(s,face){
  const [a,b,k,d]=face
  const r=noise(.034*s+4,k*1.65)+.39*noise(.131*s,k*6.28)
  const flare=1-smooth(0,Math.min(20,.25*(b-a)),Math.min(s-a,b-s))
  return d+(.38+.45*(d-4.9))*r+flare*flare*4.2
}
export function gorgeHeight(near,h,edge,rock,wave,lump){
  const {s,lateral,dx,dz}=near
  const baseline=near.y-.098
  const reach=Math.max(0,edge-1.91)
  const stairs=smooth(384,485,s)*(1-smooth(978,1130,s))
  const slope=.19*dz-.025*dx
  const broken=.51*rock+wave*1.12+lump*.79
  const right=lateral>0
  const river=smooth(1070,1170,s)*(1-smooth(2890,3028,s))*
    smooth(-21,22,(right?1:-1)*(1958-s))
  const bluff=smooth(135,230,s)*(1-smooth(430,560,s))
  const step=Math.max(0,reach-10.7*river)
  let rise=(.26+.73*bluff+.69*smooth(1040,1320,s)*(1-smooth(2730,3050,s)))
  rise*=smooth(.2,8,step)*step
  const bank=rise*(1.1+.63*broken)-river*smooth(.3,4,reach)*2.11
  let local=baseline+mix(bank,slope*smooth(0,6,reach)+.27*broken*reach,stairs)
  local+=smooth(0,2.5,reach)*(.54*broken-.22)
  // Keep the approaches free of breaks and tie the ridge into the DEM.
  const blend=smooth(52,119,s)*(1-smooth(2928,3028,s))
  const base=baseline+reach*(.01+.14*lump+.1*wave)+smooth(0,3,reach)*(.16*rock+.46*wave)-.24*smooth(.1,1,reach)
  local=mix(base,local,blend)
  return mix(local,h,smooth(mix(7,23,blend),mix(49,83,blend),edge))
}
