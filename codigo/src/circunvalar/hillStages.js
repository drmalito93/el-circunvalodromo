import {reach,stringRoads} from './roadPath.js'

// Stages in the Cerros Orientales. Each one is a list of road pieces, as
// roadPath.js reads them. `before` and `after` are what lies beyond the timing
// lines, and by default the same road goes on.
//
// CHO  Circunvalar 0, Guadalupe 6167, Las Monas 9095, Colombia 86 14962, Choachí 37342
// VER  La Calera road 0, La Virgen 2676, Alto de Silverio 4914, Las Monas 10831
// MON  Colombia 86 0, Camino Viejo 6693, Alto de Silverio 10899
// HAT  La Virgen 0, Colombia 86 road 5478
// GUA  Choachí road 0, car park 1729
// PNA  roads of the Parque Nacional: top 0, under Carrera 5 740, back at the top 1905, avenue 2184
// CAL  Calle 92 0, toll at Patios 5871, El Verjón 6568
// ROO  Instituto Roosevelt, from the avenue 0 to its car park 162
// NOR  Autopista Norte at Sesquilé 0, Sesquilé 1997, Guatavita 17650, Guasca 30900,
//      Alto de la Cuchilla 43380. In the land called norte, with its own origin.
// LCG  Patios 476, La Calera 9622, road to Sopó 17758, El Salitre 23979, Guasca 35237,
//      Alto de la Cuchilla 47699. In the land called calera, with its own origin.
//      From Guasca on it is the same road as NOR.
// SEN  Carrera Séptima northbound: Calle 92 0, Calle 100 940, Calle 127 3770, Calle 170 8957,
//      one road both ways from 10406 to 17499, La Caro 21900. In the land called septima.
// SES  southbound from La Caro 0 to where it becomes one road, at SEN 17382
// SET  southbound from SEN 10502, by Calle 170 1540 and Calle 100 9450, to Calle 92 10515
// YER  Autopista Norte 0, Castillo Marroquín 1275, turn to Yerbabuena 1660, Alto de Yerbabuena 6976 and
//      gravel from there on, road from Codito 10624, road from Sopó 14298, toll 15624, El Salitre 17655.
//      In the land called yerbabuena, with its own origin.
// S, N the avenue, in metres of norte-sur and sur-norte
const lead=226
// The one road of the Séptima, up to where its carriageways lie 8 m apart, axis
// to axis: closer than that two lanes each way do not fit.
const septimaShared={SEN:[10335,17600],SES:[4345,4563],SET:[0,165]}
export const hillDefinitions=[
  {id:'choachi-1',name:'Bogotá – Las Monas',sign:'Las Monas',signs:['Guadalupe','Las Monas'],region:'Vía a Choachí • Guadalupe',
    path:[['CHO',30,9000]],before:[['S',11070,11265],['CHO',0,30]]},
  {id:'choachi-2',name:'Las Monas – Colombia 86',sign:'Colombia 86',signs:['El Verjón','Colombia 86'],region:'Vía a Choachí • Páramo Cruz Verde',
    path:[['CHO',9000,14900]]},
  {id:'choachi-3',name:'Colombia 86 – Agua Dulce',sign:'Agua Dulce',signs:['Colombia 86','Agua Dulce'],region:'Vía a Choachí • Páramo',
    path:[['CHO',14900,20200]]},
  {id:'choachi-4',name:'Agua Dulce – La Chorrera',sign:'La Chorrera',signs:['Agua Dulce','La Chorrera'],region:'Vía a Choachí • Descenso',
    path:[['CHO',20200,28000]]},
  {id:'choachi-5',name:'La Chorrera – Choachí',sign:'Choachí',signs:['La Chorrera','Choachí'],region:'Vía a Choachí • Valle del río Blanco',
    path:[['CHO',28000,37110]]},
  // Back the other way, and the roads along the ridge. The rally drives other
  // stretches, or these ones in the other direction.
  {id:'lasmonas-bogota',name:'Las Monas – Bogotá',sign:'Bogotá',signs:['Guadalupe','Bogotá'],region:'Vía a Choachí • Descenso a Bogotá',settled:true,
    path:[['CHO',9000,40]]},
  {id:'virgen-lasmonas',name:'La Virgen – Las Monas',sign:'Las Monas',signs:['Alto de Silverio','Las Monas'],region:'El Verjón • Alto de Silverio',
    path:[['VER',2720,10780]]},
  {id:'viejo-colombia86',name:'Camino Viejo – Colombia 86',sign:'Colombia 86',signs:['Páramo','Colombia 86'],region:'Camino Viejo • Páramo',
    path:[['MON',6640,60]]},
  {id:'viejo-silverio',name:'Camino Viejo – Alto de Silverio',sign:'Alto de Silverio',signs:['Páramo','Alto de Silverio'],region:'Camino Viejo • El Verjón',
    path:[['MON',6740,10850]]},
  {id:'virgen-viejo',name:'La Virgen – Camino Viejo',sign:'Camino Viejo',signs:['La Virgen','Camino Viejo'],region:'La Virgen • Páramo',
    path:[['HAT',50,5430]]},
  {id:'guadalupe-bogota',name:'Guadalupe – Bogotá',sign:'Bogotá',signs:['Vía a Choachí','Bogotá'],region:'Guadalupe • Descenso a Bogotá',
    path:[['GUA',1600,0],['CHO',6167,40]]},
  // North of the savannah: from where the road of Curva Ciega ends to the páramo.
  ...[['guasca-cuchilla','Guasca','Alto de la Cuchilla','Vía Guasca – Sueva • Páramo',31100,43370],
    ['cuchilla-guasca','Alto de la Cuchilla','Guasca','Vía Guasca – Sueva • Descenso',43370,31100],
    ['guasca-guatavita','Guasca','Guatavita','Valle de Guasca • Guatavita',30820,18760],
    ['guatavita-guasca','Guatavita','Guasca','Guatavita • Valle de Guasca',18760,30820],
    ['guatavita-autopista','Guatavita','Autopista','Embalse de Tominé • Sesquilé',18700,1760],
    ['autopista-guatavita','Autopista','Guatavita','Autopista Norte • Sesquilé • Embalse de Tominé',260,18700]]
    .map(([id,from,to,region,a,b])=>({id,land:'norte',name:from+' – '+to,sign:to,signs:[from,to],region,path:[['NOR',a,b]]})),
  // From the toll at Patios to the same páramo, on one road without a break. The
  // whole of it takes a slow car over the half hour that a run may last, so the
  // stages overlap instead.
  ...[['patios-calera','Patios','La Calera','Vía La Calera • Descenso',560,10900],
    ['calera-guasca','La Calera','Guasca','La Calera • El Salitre • Guasca',11300,34380],
    ['salitre-cuchilla','El Salitre','Alto de la Cuchilla','El Salitre • Guasca • Páramo',24100,47689],
    ['cuchilla-salitre','Alto de la Cuchilla','El Salitre','Páramo • Guasca • El Salitre',47689,24100],
    ['guasca-calera','Guasca','La Calera','Guasca • El Salitre • La Calera',34380,11300],
    ['calera-patios','La Calera','Patios','Vía La Calera • Ascenso',10900,560]]
    .map(([id,from,to,region,a,b])=>({id,land:'calera',name:from+' – '+to,sign:to,signs:[from,to],region,path:[['LCG',a,b]],
      ...Math.max(a,b)===10900&&{recordsId:id+'-r2'}})),
  // From the Autopista, which is one way here, over the Alto de Yerbabuena to El
  // Salitre. The way back ends before it would join the traffic head on.
  ...[['autopista-salitre','Autopista','El Salitre','Castillo Marroquín • Altos de Yerbabuena',330,17420],
    ['autopista-yerbabuena','Autopista','Alto de Yerbabuena','Castillo Marroquín • Ascenso',330,6960],
    ['yerbabuena-salitre','Alto de Yerbabuena','El Salitre','Yerbabuena • Vía Sopó – La Calera',6980,17420],
    ['salitre-yerbabuena','El Salitre','Alto de Yerbabuena','Vía Sopó – La Calera • Ascenso',17420,6980],
    ['yerbabuena-autopista','Alto de Yerbabuena','Autopista','Altos de Yerbabuena • Descenso',6960,1800],
    ['salitre-autopista','El Salitre','Autopista','Vía Sopó – La Calera • Altos de Yerbabuena',17420,1800]]
    .map(([id,from,to,region,a,b])=>({id,land:'yerbabuena',name:from+' – '+to,sign:to,signs:[from,to],region,shared:{YER:[1660,18200]},path:[['YER',a,b]]})),
  // The Autopista Norte past La Caro, one carriageway for each way. From Tocancipá on
  // the line is Anabelle's. The whole of it would take too long for one run.
  ...[['caro-tocancipa','La Caro','Tocancipá','Autopista Norte • Chía • Briceño',[['TCN',240,20560]]],
    ['caro-briceno','La Caro','Briceño','Autopista Norte • Chía • Sopó',[['TCN',240,12600]]],
    ['briceno-tocancipa','Briceño','Tocancipá','Autopista Norte • Parque Jaime Duque',[['TCN',12650,20560]]],
    ['tocancipa-caro','Tocancipá','La Caro','Autopista Norte • Briceño • Chía',[['TCS',15119,35579]]],
    ['tocancipa-briceno','Tocancipá','Briceño','Autopista Norte • Parque Jaime Duque',[['TCS',15119,23059]]],
    ['briceno-caro','Briceño','La Caro','Autopista Norte • Sopó • Chía',[['TCS',23109,35579]]],
    ['tocancipa-sesquile','Tocancipá','Sesquilé','Autopista Norte • Gachancipá • Peaje El Roble',[['TCN',20600,35300]]],
    ['briceno-sesquile','Briceño','Sesquilé','Autopista Norte • Tocancipá • Gachancipá',[['TCN',12650,35300]]],
    ['sesquile-tocancipa','Sesquilé','Tocancipá','Autopista Norte • Peaje El Roble • Gachancipá',[['TCS',240,15080]]],
    ['sesquile-briceno','Sesquilé','Briceño','Autopista Norte • Gachancipá • Tocancipá',[['TCS',240,23059]]]]
    .map(([id,from,to,region,path])=>({id,land:'tocancipa',name:from+' – '+to,sign:to,signs:[from,to],region,path})),
  // Carrera Séptima. Southbound uses its own carriageway wherever there is one.
  ...[['calle92-caro','Calle 92','La Caro','Septimazo • Usaquén • Calle 170',[['SEN',140,21780]]],
    ['caro-calle92','La Caro','Calle 92','Septimazo • Calle 170 • Usaquén',[['SES',240,4563],['SEN',17382,10502],['SET',0,10285]]],
    ['calle92-calle170','Calle 92','Calle 170','Septimazo • Usaquén • Calle 134',[['SEN',140,8840]]],
    ['calle170-calle92','Calle 170','Calle 92','Septimazo • Calle 134 • Usaquén',[['SET',1650,10285]]],
    ['calle170-caro','Calle 170','La Caro','Septimazo • Calle 183 • Torca',[['SEN',9080,21780]]],
    ['caro-calle170','La Caro','Calle 170','Septimazo • Torca • Calle 183',[['SES',240,4563],['SEN',17382,10502],['SET',0,1430]]]]
    .map(([id,from,to,region,path])=>({id,land:'septima',shared:septimaShared,name:from+' – '+to,sign:to,signs:[from,to],region,path})),
  // The legs of Rally Frailejones, in running order. They stay out of the
  // zones of the time trial.
  {id:'rally-paramo',rally:true,name:'Ruta del Páramo',sign:'Camino Viejo',signs:['El Verjón','Camino Viejo'],
    region:'Colombia 86 • El Verjón • Camino Viejo',path:[['CHO',14962,9095],['VER',10831,4914],['MON',10899,6693]]},
  {id:'rally-camino-viejo',rally:true,name:'Camino Viejo a Monserrate',sign:'La Virgen',signs:['Camino Viejo','La Virgen'],
    region:'Colombia 86 • La Virgen',path:[['MON',0,6693],['HAT',5478,0]],before:[['CHO',15180,14962]]},
  {id:'rally-guadalupe',rally:true,name:'Etapa especial Guadalupe',sign:'Guadalupe',signs:['Choachí','Guadalupe'],
    region:'Monserrate • Vía a Choachí • Guadalupe',path:[['S',9942,11265],['CHO',0,6167],['GUA',0,1600]]},
  {id:'rally-canelazo',rally:true,name:'Canelazo',sign:'Calle 92',signs:['La Calera','Bogotá'],
    region:'La Virgen • Patios • Carrera Séptima',
    path:[['VER',2676,0],['CAL',6568,41],['RAM',0,404],['S',545,610],['LAT',0,279],['SEP',26,415],['N',11742,11780]]},
  {id:'rally-parque',rally:true,name:'Etapa especial Parque Nacional',sign:'Rosales',signs:['Parque Nacional','Rosales'],
    region:'Parque Nacional • Av. Circunvalar',path:[['PNA',60,2184],['N',4884,9818]]},
  // NO VECI up to the toll at Patios and back. No stage of the time trial.
  {id:'calle92-patios',roam:true,name:'Calle 92 – Patios',sign:'Patios',signs:['La Calera','Patios'],region:'Vía a La Calera • Patios',
    path:[['RAM',200,0],['CAL',41,5790]],before:[['RAM',404,200]]},
  {id:'patios-calle92',roam:true,name:'Patios – Calle 92',sign:'Calle 92',signs:['Bogotá','Calle 92'],region:'Vía a La Calera • Descenso a Bogotá',
    path:[['CAL',5790,41],['RAM',0,200]],after:[['RAM',200,404],['S',545,610]]}
// `settled` keeps the ground and roadsides a stage had before the photographs of
// Patios, El Verjón and Choachí were compared: thickets, cuttings and asphalt.
// The Séptima has its own round: tools/circunvalar/norte/LEEME.md. `grazed` keeps the
// grass of the valleys further north short, as cattle and the road crews do.
].map(def=>({andes:true,hills:true,recordsId:def.id+'-r1',rails:[],views:[],settled:def.land==='septima',grazed:['calera','norte','yerbabuena','tocancipa'].includes(def.land),scrub:/^(guasca-cuchilla|cuchilla-guasca)$/.test(def.id),
  // The road to Choachí past Las Monas, compared with photographs of 2024.
  wild:/^(choachi-[2-5]|virgen-lasmonas)$/.test(def.id),worn:/^(choachi-[2-5]|virgen-lasmonas|rally-(paramo|canelazo))$/.test(def.id),...def}))

const fields=['x','y','z','slope','bank','heading','curvature','left','right']
function around(path,side){
  const [name,from,to]=side<0?path[0]:path.at(-1),way=to<from?-1:1,[first,last]=reach(name)
  return side<0?[name,Math.max(first,Math.min(last,from-way*lead)),from]:[name,to,Math.max(first,Math.min(last,to+way*lead))]
}
function survey(def){
  const length=path=>path.reduce((m,[,a,b])=>m+Math.abs(b-a),0)
  const before=def.before??[around(def.path,-1)],after=def.after??[around(def.path,1)]
  // The road before the start and the first piece are one when they meet.
  const join=(a,b)=>{
    const p=a.at(-1),q=b[0]
    if(p&&q&&p[0]===q[0]&&p[2]===q[1]&&(p[2]-p[1])*(q[2]-q[1])>=0)return [...a.slice(0,-1),[p[0],p[1],q[2]],...b.slice(1)]
    return [...a,...b]
  }
  const whole=stringRoads(join(join(before.filter(p=>p[1]!==p[2]),def.path),after.filter(p=>p[1]!==p[2])))
  // Find the lines by place: both lie on a road's own axis.
  const find=([name,s])=>{
    let best=Infinity,at=0
    whole.marks.forEach(([row,road,from,way],i)=>{
      const k=row+Math.round((s-from)*way),end=whole.marks[i+1]?.[0]??whole.rows.length
      if(road!==name)return
      const off=Math.max(row-k,k-end+1,0)
      if(off<best){best=off;at=Math.max(row,Math.min(end-1,k))}
    })
    return at
  }
  const start=find(def.path[0].slice(0,2)),finish=find([def.path.at(-1)[0],def.path.at(-1)[2]])
  if(finish<=start||length(def.path)<50)throw Error('Stage out of order: '+def.id)
  return {...whole,start,finish}
}
// Bends as the crew reads them: at least 17° in one sweep.
export function bends(points){
  const smooth=points.map((_,i)=>{
    let sum=0,weight=0
    for(let k=-6;k<=6;k++){
      const p=points[i+k]
      if(!p)continue
      const g=Math.exp(-((k/3)**2))
      sum+=g*p.curvature;weight+=g
    }
    return sum/weight
  }),list=[]
  for(let i=0;i<smooth.length;){
    const side=Math.sign(smooth[i])
    if(Math.abs(smooth[i])<.004){i++;continue}
    let j=i,quiet=0
    while(j<smooth.length&&quiet<9){
      quiet=smooth[j]*side<.003?quiet+1:0
      j++
    }
    const end=j-quiet,len=end-i,delta=points[Math.min(end,points.length-1)].heading-points[i].heading
    if(len>8&&Math.abs(delta)>.3){
      let turned=0,centre=0
      for(let k=i;k<end;k++){turned+=smooth[k];centre+=smooth[k]*(k-i)}
      list.push([i,len,delta,Math.max(-.5,Math.min(.5,1.6*(centre/turned/len-.5)))])
    }
    i=Math.max(end,i+1)
  }
  return list.filter(([s,len])=>s>25&&s+len<points.length-15)
}

// The lanes painted on the Séptima, from its width, by the rule of pintura() in
// tools/circunvalar/norte/septima_obra.py. Each row is [from, painted, used]: a lane
// that comes and goes within `pocket` metres is for turning, and traffic leaves it be.
const pocket=300
export function lanePlan(rows,start){
  const half=rows.map(p=>(p.left+p.right)/2),last=half.length-1,near=[],find=v=>{
    let a=0,b=near.length
    while(a<b){const m=a+b>>1;if(near[m]<v)a=m+1;else b=m}
    return a
  }
  const at=i=>half[Math.max(0,Math.min(last,i))]
  for(let k=-100;k<=100;k++)near.push(at(k))
  near.sort((a,b)=>a-b)
  const painted=half.map((_,i)=>{
    if(i){near.splice(find(at(i-101)),1);near.splice(find(at(i+100)),0,at(i+100))}
    return Math.max(2,Math.min(4,Math.round(near[100]*2/3.35)))
  })
  const used=painted.map(()=>2)
  for(const n of [3,4])for(let i=0;i<=last;i++){
    let end=i
    while(end<=last&&painted[end]>=n)end++
    if(end-i>=pocket)used.fill(n,i,end)
    i=end
  }
  return painted.flatMap((n,i)=>i&&n===painted[i-1]&&used[i]===used[i-1]?[]:[[i-start,n,used[i]]])
}

// From where to where along a stage both directions share the asphalt, given
// in metres of each of its roads. Elsewhere each direction has its own.
function together(marks,shared,start,count){
  let first=Infinity,last=-Infinity
  marks.forEach(([row,road,from,way],i)=>{
    if(!shared[road])return
    const end=(marks[i+1]?.[0]??count)-1,[a,b]=shared[road].map(s=>row+(s-from)*way).sort((a,b)=>a-b)
    if(b<row||a>end)return
    first=Math.min(first,Math.max(row,a));last=Math.max(last,Math.min(end,b))
  })
  return first>last?[1,0]:[first-start,last-start]
}

function measured(def){
  const {rows,surfaces,joints,marks,start,finish}=survey(def),datum=Math.round(rows[start].y*10)/10
  const last=rows.length-1,change=(k,i)=>{
    const a=Math.max(0,i-2),b=Math.min(last,i+2)
    return (rows[b][k]-rows[a][k])/(b-a)
  }
  const all=rows.map((p,i)=>({x:p.x,y:p.y-datum,z:p.z,s:i-start,heading:p.heading,slope:change('y',i),curvature:change('heading',i),
    left:p.left,right:p.right,bank:p.bank}))
  const length=finish-start,points=all.slice(start,finish+1)
  const notes=bends(points).map(([s,len,delta,apex])=>{
    const radius=1/Math.max(...points.slice(s,s+len+1).map(p=>Math.abs(p.curvature)))
    return {s,len,apex:Math.abs(apex)<.05?0:apex,modifier:apex>.25?'Tightens':apex<-.25?'Opens':'',start:points[s].heading,delta,radius,
      dir:delta>0?'right':'left',hairpin:Math.abs(delta)>=125*Math.PI/180,
      severity:radius<33?1:radius<43?2:radius<55?3:radius<78?4:radius<120?5:6}
  })
  function sample(s){
    const at=Math.max(0,Math.min(last-.001,s+start)),i=Math.floor(at),t=at-i,a=all[i],b=all[i+1],p={s}
    for(const k of fields)p[k]=a[k]+(b[k]-a[k])*t
    // Past the end of a road the line runs straight on.
    const over=s+start<0?s+start:s+start>last?s+start-last:0
    if(over){p.x+=Math.sin(p.heading)*over;p.z-=Math.cos(p.heading)*over;p.y+=p.slope*over}
    return p
  }
  const grounds=surfaces.map(([i,kind])=>[i-start,kind]),widths=points.map(p=>p.left+p.right).sort((a,b)=>a-b)
  while(grounds.length>1&&grounds[1][0]<=0)grounds.shift()
  grounds[0][0]=0
  while(grounds.length>1&&grounds.at(-1)[0]>=length)grounds.pop()
  const loose=grounds.map(([,kind])=>kind==='gravel'||kind==='rock')
  // The road, its own metre at a place along the stage, and -1 where the stage runs against it.
  const roadAt=s=>{
    const row=Math.max(0,Math.min(last,Math.round(s)+start)),[at,name,from,way]=marks.findLast(m=>m[0]<=row)
    return [name,from+(row-at)*way,way]
  }
  return {datum,length,points,notes,sample,roadAt,lanes:def.land==='septima'?lanePlan(rows,start):null,surfaces:grounds,joints:joints.map(([i,n,key])=>[i-start,n,key]),
    surface:loose.every(Boolean)?'gravel':loose.some(Boolean)?'mixed':'asphalt',
    width:Math.round(widths[widths.length>>1]*10)/10,elevation:Math.round(points[length].y),startAltitude:Math.round(datum),
    edge:(s,side)=>side<0?sample(s).left:sample(s).right,
    splits:def.splits??[Math.round(length/3),Math.round(length*2/3)],twoWay:def.shared?together(marks,def.shared,start,rows.length):[-start,last-start]}
}
const lazy=['datum','length','points','notes','sample','roadAt','lanes','surfaces','joints','surface','width','elevation','startAltitude','edge','splits','twoWay']
// The roads are only unpacked for a stage that is looked at.
export function hillStage(def,index){
  let made
  const track={...def,number:index+1,potholes:[]}
  for(const key of lazy)Object.defineProperty(track,key,{enumerable:true,configurable:true,get(){return (made??=measured(def))[key]}})
  return track
}
