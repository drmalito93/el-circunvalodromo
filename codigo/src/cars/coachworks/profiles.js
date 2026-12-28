import {running} from '../raid/setup.js'
import {perch} from '../../drivingViews.js'
import {clamp,mix,smooth,pi} from '../dacia1300/extSurface.js'

// Stations are measured from the wheelbase midpoint in metres. -Z faces
// forward. Column order: z, half width, belt height, crease, shoulder
// width and bottom flange. Use separate sections for each bodyshell so a
// door shut, reveal and sill always meet the same curved sheet.
const tables={
  // The Sport is an R12 front half on a floor shortened by 200 mm. The
  // stations are scaled between the hubs of a 1988 car seen side-on.
  sport:{
    press:.171,lead:.21,axle:1.12,track:1.312,radius:.286,tyre:.165,sill:.132,
    front:[-.655,-.18],back:[1.402,.937],post:[.392,.386],quarter:[1.055,.86],
    roof:[.624,1.262,1.274,.036],bow:.075,
    frontArch:[.344,.306,.302,2.1],rearArch:[.34,.30,.277,2.3],
    door:[.291],handle:.872,mirrorZ:-.541,
    bonnet:[.655,-.899,-1.868,.752],boot:[.662,1.404,.962],
    stations:[
      [-1.888,.744,.752,.655,.046,.345],[-1.856,.764,.777,.668,.048,.342],
      [-1.742,.779,.803,.678,.056,.336],[-1.4,.793,.853,.693,.068,.301],
      [-1.12,.8,.884,.702,.079,.262],[-.655,.807,.923,.712,.09,.238],
      [-.131,.809,.934,.718,.094,.236],[.42,.808,.942,.721,.094,.238],
      [.92,.804,.951,.721,.088,.252],[1.402,.798,.955,.715,.081,.327],
      [1.76,.787,.918,.706,.074,.367],[1.97,.772,.876,.696,.067,.392],
      [2.03,.752,.855,.688,.054,.403]
    ]
  },
  // Short nose, long engine overhang. The front lid is a clamshell: its
  // shut line runs along the wing from the nose to the door.
  eleven:{
    shut:.752,louvres:[1.555,.118,.0204],
    axle:1.135,track:1.238,radius:.289,tyre:.145,sill:.036,
    front:[-.701,-.392],back:[1.288,.998],post:[.116,.104],quarter:[.775,.737],
    roof:[.601,1.293,1.301,.061],bow:.064,
    frontArch:[.312,.298,.283,2.5],rearArch:[.338,.298,.247,2.9],
    door:[.016,.716],handle:.812,mirrorZ:-.541,
    bonnet:[.585,-.806,-1.764,.76],boot:[.617,1.29,.927],
    stations:[
      [-1.79,.68,.786,.612,.05,.312],[-1.757,.712,.812,.616,.05,.302],
      [-1.68,.724,.835,.621,.051,.29],[-1.42,.735,.868,.63,.055,.262],
      [-1.135,.74,.887,.636,.058,.235],[-.701,.743,.907,.642,.063,.214],
      [-.24,.745,.912,.645,.065,.212],[.23,.745,.915,.647,.065,.212],
      [.84,.744,.919,.648,.065,.222],[1.288,.742,.913,.646,.062,.246],
      [1.61,.736,.886,.64,.058,.296],[1.85,.724,.856,.632,.052,.352],
      [1.92,.71,.843,.628,.047,.372],[1.955,.688,.826,.624,.042,.382]
    ]
  },
  pickup:{
    press:.186,lead:.27,axle:1.3375,track:1.327,radius:.315,tyre:.175,
    front:[-.855,-.398],back:[.457,.373],post:[.126,.103],
    roof:[.626,1.421,1.469,.076],bow:.076,
    frontArch:[.38,.345,.347,2.13],rearArch:[.406,.374,.341,2.53],
    door:[-.048],handle:.937,mirrorZ:-.728,
    bonnet:[.646,-1.12,-2.085,.84],boot:[.63,2.293,.627],
    stations:[
      [-2.097,.735,.789,.688,.059,.37],[-2.068,.756,.816,.7,.061,.366],[-2.01,.771,.847,.715,.063,.363],
      [-1.89,.784,.883,.728,.066,.36],[-1.43,.799,.938,.756,.072,.337],
      [-.855,.809,.99,.769,.088,.319],[-.229,.813,1.007,.784,.092,.312],
      [.389,.812,1.017,.796,.088,.313],[.457,.813,1.019,.796,.087,.313],
      [.519,.815,1.02,.798,.078,.316],[.625,.816,1.02,.801,.07,.316],
      [1.56,.816,1.02,.806,.068,.333],[2.245,.816,1.018,.811,.064,.369],
      [2.292,.797,1.008,.811,.05,.377]
    ]
  }
}

// Shape-preserving Hermite fit. Avoid overshoot at the short crowded
// stations by the wrapped ends of the wings.
function spline(rows,i){
  const n=rows.length-1
  const slopes=rows.slice(1).map((b,j)=>(b[i]-rows[j][i])/(b[0]-rows[j][0]))
  const tangent=[slopes[0]]
  for(let j=1;j<n;j++){
    const a=slopes[j-1],b=slopes[j]
    tangent.push(a*b<=0?0:2*a*b/(a+b))
  }
  tangent.push(slopes[n-1])
  return z=>{
    let j=0
    while(j<n-1&&z>rows[j+1][0])j++
    const a=rows[j],b=rows[j+1],h=b[0]-a[0],t=clamp((z-a[0])/h)
    return mix(a[i],b[i],t*t*(3-2*t))+t*(1-t)*h*((1-t)*tangent[j]-t*tangent[j+1])
  }
}

export function profileFor(key,spec=tables[key]){
  const rows=spec.stations
  const eleven=key==='eleven',pickup=key==='pickup',sport=key==='sport'
  const halfWidth=spline(rows,1),belt=spline(rows,2),crease=spline(rows,3),shoulder=spline(rows,4),floor=spline(rows,5)
  const nose=rows[0][0],tail=rows.at(-1)[0],ledge=z=>halfWidth(z)-shoulder(z)
  const {front,back,axle,door,handle}=spec
  spec.press??=.073;spec.lead??=.09
  const [cap,fore,aft,crown]=spec.roof
  const tip=(end,t)=>{
    const [foot,top]=end<0?front:back
    const radius=end>0&&pickup?.009:.016
    return mix(foot,top,t)+end*radius*Math.sin(t*pi)-end*.012*t*t*(1-t)
  }
  const along=z=>clamp((z-front[1])/(back[1]-front[1]))
  const roofEdge=z=>{
    const f=along(z)
    return mix(fore,aft,f)+.025*Math.sin(pi*f)-.008*(1-Math.sin(pi*f))**6
  }
  const sideGlass=(s,z,t,d=0)=>{
    const x=mix(ledge(z),cap,t)+.012*Math.sin(pi*t)+d
    return [s*x,mix(belt(z),roofEdge(z),t),z]
  }
  const arch=(rear)=>rear?spec.rearArch:spec.frontArch
  const archHeight=z=>{
    const [width,start,rise,p]=arch(z>0)
    const near=clamp(Math.abs(Math.abs(z)-axle)/width)
    return start+rise*(1-near**p)**(1/p)
  }
  const sideWidth=(z,y)=>{
    const rise=crease(z),u=clamp((y-rise)/(belt(z)-rise))
    const [span,h,r,n]=arch(z>0),a=Math.abs(Math.abs(z)-axle)
    const w=((a/span)**n+(Math.max(0,y-h)/r)**n)**(1/n)
    const flare=(spec.raid?.006:pickup?.019:.013)*Math.exp(-(((w-1.024)/.076)**2))
    const down=Math.max(0,rise-y)
    const dip=pickup?.018*down+.012*smooth((down-.33)/.106):
      .025*down+.097*down**2+.023*smooth((down-.31)/.107)+.014*smooth((down-.421)/.053)
    const pressed=shoulder(z)*(.47*u+.42*u*u+.11*smooth((u-.823)/.177))
    const ridge=(eleven?.0042:.0048)*Math.exp(-(((rise-y)/.011)**2))
    const roll=pickup?.007*smooth((z-.4)/.1)*smooth((u-.823)/.051)*(1-smooth((u-.922)/.064)):0
    const hollow=sport?.013*Math.exp(-(((z-door[0])/.082)**4+((y-handle+.006)/.029)**2)):0
    return halfWidth(z)-pressed-dip+flare*(1-u)+ridge-roll-hollow
  }
  const top=(z,x)=>{
    const r=clamp(Math.abs(x)/ledge(z)),centre=1-r*r
    const front=z<0
    const edge=front?spec.bonnet[0]:spec.boot[0]
    const seam=clamp((Math.abs(z)-(front?-spec.bonnet[1]:spec.boot[1])+.036)/.036)
    const span=front?z-nose:tail-z
    const arch=(.014*centre+.019*(1-r**18))*(1-.18*Math.exp(-span/.042))
    const gutter=.005*Math.exp(-(((Math.abs(x)-edge)/.009)**2))*seam*(front&&eleven?0:1)
    const rim=.0025*Math.exp(-(((Math.abs(x)-edge-.034)/.022)**2))*(front&&eleven?0:1)
    const swage=front&&eleven?-mix(.083,.012,clamp(span/.86))*(1-clamp(Math.abs(x)/.53)**1.35)-.008*smooth((.545-Math.abs(x))/.07):
      front?.009*smooth((spec.press-Math.abs(x))/.019)*smooth((span-spec.lead)/.06):0
    return belt(z)+arch+swage*seam+rim*seam-gutter
  }
  const bow=(end,t)=>end*(end>0&&pickup?.012:spec.bow-.039*t+.009*Math.sin(pi*t))
  const roof=(z,u)=>{
    const t=along(z),b=1-u*u
    const dz=mix(bow(-1,1),bow(1,1),t)*b
    return [cap*u,roofEdge(z)+(crown+.019*Math.sin(pi*t))*Math.max(0,b)**.59,z+dz]
  }
  const windscreen=(end,u,t,d=0)=>{
    const z=tip(end,t),p=sideGlass(1,z,t),b=1-u*u
    const foot=tip(end,0)+bow(end,0)*b
    const base=top(foot,u*ledge(foot))
    const high=roof(tip(end,1),u)[1]
    return [u*p[0],mix(base,high,t)+.012*Math.sin(pi*t)*b+(pickup&&end>0?.05:.62)*d,z+bow(end,t)*b+end*d*.79]
  }
  return {...spec,key,driver:perch(key).driver,eleven,sport,pickup,nose,tail,ledge,belt,halfWidth,floor,crease,roofEdge,arch,archHeight,
    sideWidth,sideGlass,tip,top,roof,windscreen}
}

export const profiles=Object.fromEntries(Object.keys(tables).map(key=>[key,profileFor(key)]))

// Cut the opening into the Papuc pressing itself. The cab, bed, bumper
// mounts, glass, door hinges and floor stations still belong to the 1304.
export const competitionTruck=profileFor('pickup',{
  ...tables.pickup,...running,raid:true,
  frontArch:[.409,.362,.443,2.14],rearArch:[.427,.384,.428,2.55]
})
export const shellFor=entry=>entry?.raid?competitionTruck:profiles[entry?.family]
