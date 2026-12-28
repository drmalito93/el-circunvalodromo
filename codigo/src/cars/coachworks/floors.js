import {seq,clamp,smooth,mix,tau} from '../dacia1300/extSurface.js'
import {foundry,alloy,iron,bright,rubber,galvanised,casting,graphite,brass,baked,enamel,cavity} from '../dacia1300/machining.js'

const sides=[-1,1]
const crackle=alloy(0x272726,.742,.191),seam=alloy(0x574b3d,.641,.421)
const bundy=alloy(0x8c765f,.443,.571),tin=alloy(0x87847a,.598,.623)

function pan(b,p,paint){
  // The R8-derived floor has a small gear linkage spine. The pickup
  // has a deep tunnel above the 51 C transfer case and propeller shafts.
  const truck=p.pickup
  const fore=truck?-1.018:-.841,aft=truck?.527:.844,width=truck?.751:.664
  const bottom=truck?.312:.232
  const sheet=(x,z)=>{
    const a=Math.abs(x)
    const inner=smooth((a-.15)/.049),outer=smooth((width-.083-a)/.062)
    const edges=smooth((z-fore)/.192)*smooth((aft-z)/.179)
    const tunnel=smooth(((truck?.162:.116)-a)/.062)
    const rib=smooth((.42+Math.cos((a-.204)*66))/1.103)
    return bottom+(truck?.19:.088)*tunnel+.024+.079*(1-edges)-
      .019*inner*outer*edges*rib*smooth(Math.abs(z+.041)/.084)
  }
  b.grid(paint,148,seq(44,fore,aft),(u,z)=>{
    const x=width*(u*2-1)
    return [x,sheet(x,z),z]
  })
  for(const z of [fore+.061,-.045,aft-.083]){
    const path=seq(34,-width+.025,width-.025)
    b.grid(seam,path,[[-.032,.009],[-.021,-.021],[.022,-.021],[.035,.007]],
      (x,[dz,y])=>[x,sheet(x,z+dz)+y,z+dz])
    for(const s of sides)for(const d of [.184,.412,width-.061]){
      b.bolt([s*d,sheet(s*d,z)-.023,z],.007,'y',galvanised,true)
    }
  }
  for(const s of sides){
    const sill=s*(width-.033)
    b.box(paint,[sill,bottom+.036,(fore+aft)*.5],[.107,.085,aft-fore+.041],.015)
    b.box(seam,[sill,bottom-.009,(fore+aft)*.5],[.012,.025,aft-fore+.018])
    for(let i=0;i<5;i++){
      const z=mix(fore+.125,aft-.127,i/4)
      b.cyl(rubber,[sill-s*.029,bottom-.009,z],.011,.008,'y',10)
    }
    const rail=s*(truck?.397:.365)
    // Paired front crossmember, rack mounts and tie-brackets.
    const z=-p.axle
    const y=truck?.296:.232
    b.box(iron,[rail,y+.048,z],[.09,.123,.493],.014)
    b.box(crackle,[rail,y+.071,z-.308],[.084,.119,.272],.009)
    b.box(crackle,[rail,y+.037,z+.354],[.077,.093,.316],.009)
    for(const dz of [-.178,.178]){
      b.box(seam,[rail,y,z+dz],[.133,.043,.088],.007)
      b.bolt([rail,y-.022,z+dz],.014,'y',bright,true)
      b.rod(iron,[rail,y+.071,z+dz],[rail-s*.051,y+.242,z+dz*.811],.023)
    }
    b.box(graphite,[rail*.7,y+.09,z+.116],[.121,.064,.076],.014)
    b.rod(casting,[rail*.53,y+.093,z+.116],[rail*.891,y+.093,z+.116],.022)
    for(let i=0;i<7;i++)b.cyl(rubber,[rail*(.761+.034*i),y+.093,z+.116],.029-i*.0015,.008,'x',9)
    b.rod(iron,[rail*.687,y+.091,z+.115],[rail,y+.061,z+.18],.014)
  }
  b.cyl(iron,[0,truck?.325:.267,-p.axle+.116],.033,.526,'x',13)
  b.box(crackle,[0,truck?.337:.267,-p.axle-.267],[.784,.076,.085],.016)
  b.box(iron,[0,truck?.341:.254,-p.axle+.257],[.765,.066,.088],.014)
}

function feed(b,x,y,z,w,h,d){
  // Two pressed halves, folded seam, straps, level sender and drain.
  b.box(crackle,[x,y,z],[w,h,d],.04)
  b.box(iron,[x,y,z],[w+.021,.012,d+.018],.006)
  for(const s of sides){
    const a=x+s*w*.339
    const f=z-d*.5,t=z+d*.5
    b.pipe(iron,[[a,y+.119,f-.021],[a,y-h*.41,f-.008],[a,y-h*.534,f+.052],
      [a,y-h*.534,t-.052],[a,y-h*.41,t+.008],[a,y+.119,t+.021]],.011)
    b.box(seam,[a,y-h*.52,z],[.041,.009,d-.041],.004)
    b.bolt([a,y-h*.46,f+.011],.008,'y',galvanised)
  }
  b.bolt([x+.065,y-h*.51,z-.012],.012,'y',brass,true)
  b.cyl(iron,[x,y+h*.51,z],.059,.024,'y',16)
  for(let i=0;i<4;i++)b.box(graphite,[x-w*.25+w*i/6,y-h*.499,z],[.026,.018,d*.686],.008)
}

function wheelBasket(b,x,y,z,r){
  // A narrow pressed steel wheel carried flat. The cavity in the rim
  // lets the eye on the cradle pull the spare up against the crossrail.
  const ironGray=alloy(0x78797b,.491,.462)
  const sections=[[-.052,.59],[-.074,.656],[-.082,.787],[-.069,.936],[-.052,1],[.052,1],[.073,.932],[.08,.726],[.056,.59]]
  b.grid(rubber,48,sections,(u,[h,d])=>[x+r*d*Math.sin(tau*u),y+h,z+r*d*Math.cos(tau*u)])
  for(const d of [-.065,-.047,.047,.065])b.ring(graphite,[x,y+d,z],r*.931,.003,'y',35)
  for(let j=0;j<52;j++){
    const a=tau*j/52
    b.box(rubber,[x+r*.984*Math.sin(a),y,z+r*.984*Math.cos(a)],[r*.1,.125,.014],0,[0,a,.12])
  }
  b.cyl(ironGray,[x,y,z],r*.599,.112,'y',32)
  b.ring(ironGray,[x,y-.054,z],r*.599,.011,'y',32)
  b.cyl(graphite,[x,y-.058,z],r*.196,.008,'y',18)
  for(let i=0;i<10;i++){
    const a=i*tau/10
    b.cyl(cavity,[x+r*.473*Math.sin(a),y-.058,z+r*.473*Math.cos(a)],.015,.009,'y',10)
  }
  for(const s of sides){
    const u=x+s*r*.574
    b.pipe(iron,[[u,y+.092,z-r],[u,y-.079,z-r*.79],[u,y-.09,z+.124],[u,y-.052,z+r*.91],[u,y+.085,z+r]],.011)
  }
  b.rod(iron,[x-r*.61,y-.109,z],[x+r*.61,y-.109,z],.012)
  b.bolt([x,y-.125,z],.016,'y',galvanised,true)
}

function rearFloor(b,p,paint){
  const front=p.nose+.054,back=p.tail-.112
  // Luggage well and lower front opening. No sump, driveshafts or
  // radiator under the nose of a rear-engined 1100.
  b.grid(paint,20,[[front,.522],[front,.326],[-1.661,.294],[-1.258,.292],[-1.057,.338],[-.851,.328]],
    (u,[z,y])=>[(u-.5)*.996,y+.017*Math.cos(8*tau*u),z])
  b.box(crackle,[0,.519,-1.293],[1.015,.033,.814],.014)
  b.box(paint,[0,.597,-.871],[1.107,.58,.051],.014)
  wheelBasket(b,0,.409,-1.456,.277)
  b.rod(iron,[-.257,.283,-1.72],[.257,.283,-1.72],.016)
  b.pipe(seam,[[-.257,.26,-1.72],[-.277,.241,-1.503],[0,.237,-1.443],[.277,.241,-1.503],[.257,.26,-1.72]],.011)
  for(const s of sides){
    b.box(paint,[s*.361,.578,-1.346],[.161,.096,.668],.029)
    b.box(crackle,[s*.425,.622,-1.128],[.124,.186,.234],.033)
    b.box(paint,[s*.466,.545,-1.324],[.092,.385,.878],.024)
    b.box(paint,[s*.386,.421,1.301],[.115,.154,.849],.025)
    b.box(graphite,[s*.386,.332,1.199],[.062,.037,1.035],.013)
    b.box(paint,[s*.446,.669,1.116],[.149,.141,.373],.027)
    b.cyl(iron,[s*.439,.61,1.113],.083,.021,'y',18)
    b.bolt([s*.439,.591,1.113],.012,'y',bright,true)
    b.rod(graphite,[s*.386,.446,1.705],[s*.386,.348,1.602],.023)
    b.rod(graphite,[s*.414,.379,1.005],[s*.414,.282,.627],.028)
    b.box(iron,[s*.382,.286,.647],[.172,.092,.096],.017)
    for(const z of [.647,1.334,1.694])b.bolt([s*.385,z<.7?.242:.314,z],.011,'y',bright,true)
  }
  b.box(iron,[0,.332,back-.032],[.91,.083,.086],.016)
  for(const x of [-.217,.217]){
    b.box(rubber,[x,.395,1.486],[.072,.09,.16],.016)
    b.box(iron,[x,.344,1.48],[.258,.039,.127],.007)
    b.bolt([x,.32,1.483],.014,'y',galvanised,true)
  }
  b.box(paint,[0,.627,.76],[1.085,.508,.074],.023)
  b.box(graphite,[0,.634,1.038],[1.044,.491,.017],.012)
  feed(b,0,.599,.883,.799,.266,.216)
  b.pipe(iron,[[.307,.67,.901],[.402,.746,.972],[.54,.777,1.157],[.625,.79,1.208]],.022)
  b.pipe(bundy,[[.033,.732,.884],[.283,.725,.947],[.326,.464,1.053],[.197,.436,1.338]],.005,23,6)
  // Two hard hydraulic lines follow the pressed spine to the rear discs.
  for(let i=0;i<2;i++){
    const x=-.137-.021*i
    b.pipe(bundy,[[x,.421,-1.052],[x,.287,-.758],[x,.247,-.428],[x,.243,.437],[x,.312,.768],[x,.332,.96]],.004,21,6)
    for(const z of [-.421,-.025,.393])b.box(iron,[x,.238,z],[.022,.008,.015])
  }
  // The compact transverse silencer sits directly below the rear apron.
  b.pipe(baked,[[-.235,.447,1.347],[-.235,.334,1.404],[-.239,.262,1.55],[-.282,.302,1.721],
    [-.232,.314,1.717],[.198,.318,1.71],[.292,.308,1.75],[.286,.3,1.823]],.022,34,11)
  b.cyl(tin,[0,.3,1.799],.061,.599,'x',22)
  for(const a of [-.294,-.248,.248,.294]){
    b.ring(iron,[a,.3,1.799],.062,.004,'x',19)
    if(Math.abs(a)<.29)b.rod(iron,[a,.351,1.803],[a,.372,1.762],.009)
  }
  b.pipe(baked,[[-.298,.303,1.796],[-.345,.299,1.8],[-.421,.291,1.848],[-.437,.287,2.012]],.024)
  b.cyl(cavity,[-.437,.287,2.014],.021,.003,'z')
  b.ring(galvanised,[-.437,.287,2.013],.023,.0025,'z')
}

function utilityFloor(b,p,paint){
  const bearing=.14,half=p.axle
  const path=[[-2.033,.434],[-1.714,.398],[-1.238,.396],[-.974,.376],[-.778,.328],
    [.329,.33],[.546,.409],[.851,.457],[1.113,.54],[1.38,.569],[1.638,.541],[1.952,.469],[2.242,.463]]
  const section=[[-.044,.067],[-.044,-.066],[-.038,-.071],[.039,-.071],[.044,-.065],[.044,.065],[-.044,.067]]
  for(const s of sides){
    // Full-height boxed rails kick up over the live rear axle.
    b.grid(paint,section,path,([dx,d],[z,h])=>[s*(.452+dx),h+d,z])
    b.line(seam,path.map(([z,h])=>[s*.491,h-.065,z]),.005,6,28)
    for(const [z,h] of path.slice(1,-1)){
      b.cyl(crackle,[s*.452,h-.072,z],.017,.006,'y',10)
      b.cyl(cavity,[s*.452,h-.076,z],.01,.003,'y',10)
    }
    for(const [z,h] of [[half-.626,.373],[half+.664,.39]]){
      for(const d of [-.04,.04]){
        b.box(iron,[s*.452+d,h+.041,z],[.009,.12,.068],.004)
        b.bolt([s*.452+d,h+.077,z],.013,'x',galvanised,true)
      }
    }
    b.box(iron,[s*.452,.586,1.099],[.115,.115,.109],.01)
    b.cyl(rubber,[s*.452,.49,half],.041,.079,'y',13,.029)
    b.box(iron,[s*.452,.537,half],[.094,.019,.096],.006)
    // Fuel and brake pipes tuck into the inside face of the frame.
    for(let i=0;i<3;i++){
      const x=.398-i*.011
      b.line(i===1?galvanised:bundy,path.slice(1,i===2?9:11).map(([z,h])=>[s*x,h-.018,z]),.0041,6,32)
    }
    for(const z of [.576,.976,1.54,1.917,2.194]){
      const shelf=z<.8||z>1.8
      b.box(iron,[s*.449,shelf?.567:.611,z],[.087,shelf?.148:.055,.077],.008)
      b.bolt([s*.49,.592,z],.011,'x',bright,true)
    }
    b.box(iron,[s*.319,.354,bearing],[.287,.033,.056],.007)
    b.rod(iron,[s*.061,.422,bearing],[s*.21,.354,bearing],.024)
    b.bolt([s*.213,.333,bearing],.012,'y',galvanised,true)
    b.box(enamel,[s*.644,.309,-.313],[.143,.029,1.315],.011)
    b.box(iron,[s*.237,.439,-1.682],[.197,.084,.093],.01)
    b.box(rubber,[s*.219,.493,-1.682],[.078,.045,.086],.012)
  }
  for(const z of [.553,.934,1.53,1.934,2.194]){
    b.box(crackle,[0,.615,z],[z===1.53?1.008:1.425,.051,.089],.008)
    b.box(iron,[0,.591,z],[z===1.53?1.008:1.425,.006,.117])
  }
  b.cyl(graphite,[0,.357,bearing],.075,.066,'z',19)
  b.ring(rubber,[0,.357,bearing-.036],.061,.014,'z')
  b.ring(galvanised,[0,.357,bearing+.036],.048,.007,'z')
  // Tail section of the 51 C. High selector clears the rotating joint.
  b.box(casting,[0,.376,-.8],[.181,.184,.226],.036)
  b.ribs(0,.381,-.791,.19,.099,.116,5,2,tin)
  b.cyl(iron,[0,.354,-.722],.055,.083,'z',17)
  b.rod(graphite,[-.068,.432,-.828],[-.068,.446,-.198],.012)
  b.cyl(rubber,[-.068,.443,-.231],.028,.137,'z',14)
  b.pipe(iron,[[.089,.421,-1.106],[.142,.408,-.871],[.143,.405,-.326],[.109,.472,-.245]],.009)
  b.box(enamel,[0,.519,-.985],[1.042,.287,.039],.017)
  // Offset, saddle-free tank on the right, with the prop shaft on its left.
  feed(b,.268,.346,.706,.296,.243,.698)
  b.pipe(graphite,[[.338,.466,.737],[.369,.523,.796],[.617,.584,.8],[.728,.746,.822],[.798,.773,.823]],.024)
  b.pipe(bundy,[[.277,.475,.716],[.232,.451,.469],[.376,.354,.259],[.392,.349,-.309],[.362,.401,-1.122]],.006)
  // Longitudinal centre muffler to the left, then a kick up over the axle.
  b.pipe(baked,[[.235,.527,-1.537],[.24,.311,-1.427],[.24,.247,-1.201],[.162,.24,-.845],
    [-.148,.225,-.625],[-.229,.229,-.223],[-.247,.244,.082],[-.248,.251,.602]],.024,44,12)
  b.cyl(tin,[-.248,.251,.526],.078,.574,'z',22)
  for(const z of [.245,.318,.743,.807]){
    b.ring(iron,[-.248,.251,z],.079,.004,'z',23)
    if(z>.276&&z<.77)b.pipe(iron,[[-.309,.218,z],[-.347,.227,z],[-.359,.301,z],[-.425,.366,z]],.008,12)
  }
  b.pipe(baked,[[-.248,.251,.813],[-.258,.274,.945],[-.297,.51,1.217],[-.294,.524,1.395],
    [-.306,.413,1.56],[-.357,.319,1.742],[-.369,.292,2.171],[-.381,.284,2.266]],.024,42,12)
  b.cyl(cavity,[-.381,.284,2.268],.021,.003,'z')
  b.ring(bright,[-.381,.284,2.267],.023,.002,'z',18)
  b.rod(iron,[-.369,.308,2.135],[-.453,.411,2.128],.01)
  if(!p.raid)wheelBasket(b,0,.443,1.897,.313)
  for(const s of sides){
    if(p.raid){
      b.rod(iron,[s*.445,.476,1.701],[0,.49,2.169],.021)
      b.box(iron,[s*.446,.47,1.702],[.087,.011,.115],.004)
      b.bolt([s*.446,.455,1.717],.012,'y',galvanised,true)
      b.rod(iron,[s*.45,.468,2.169],[0,.49,2.169],.024)
    }else{
      b.rod(iron,[s*.179,.512,1.579],[s*.261,.604,1.528],.013)
      b.rod(iron,[s*.179,.523,2.208],[s*.243,.601,2.19],.013)
    }
    b.box(graphite,[s*.643,.567,1.902],[.234,.093,.422],.024)
    b.rod(iron,[s*.51,.478,2.142],[s*.722,.57,2.112],.027)
  }
}

export function runningChassis(entry,p,transaxle){
  const b=foundry(p.pickup?'1304 box rails, carrier and 51 C gearbox':'1100 steering rack, front well and rear transaxle',.103)
  const paint=alloy(entry.colour,.67,.21)
  // Rotate the R8 gearbox about its axle line so the input shaft faces
  // the engine in the rear overhang. The linkage follows the centre spine.
  transaxle(b,p.pickup?'51C':false)
  b.form(g=>{
    if(p.pickup)g.translate(0,.079,-.1175)
    else {g.rotateY(Math.PI);g.translate(0,.004,-.085)}
  })
  pan(b,p,paint)
  if(p.pickup)utilityFloor(b,p,paint)
  else rearFloor(b,p,paint)
  return b.finish((x,y)=>mix(.94,.325,smooth((y-(p.pickup?.224:.157))/.269))*(.86+.14*clamp(Math.abs(x)*2.1)),-1)
}
