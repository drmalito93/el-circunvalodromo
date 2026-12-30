import {circuitRoutes} from './circuitRoutes.js'
import {bends} from './hillStages.js'

// The four closed circuits of the Assetto Corsa track. A circuit is a stage
// whose road starts again where it ends: sample() takes any distance, also
// before the line, and answers with the same metre of the lap it falls on.
const about={
  parque:{name:'Circuito del Parque Nacional',sign:'Parque Nacional',signs:['Carrera 5','Parque Nacional'],
    region:'Carrera 5 • Woods of the park'},
  javeriana:{name:'Circuito Javeriana',sign:'Javeriana',signs:['Parque Nacional','Javeriana'],
    region:'Carrera 5 • Parque Nacional • Circunvalar'},
  monserrate:{name:'Circuito Monserrate',sign:'Monserrate',signs:['Monserrate','Calle 26'],
    region:'Parque Nacional • Monserrate • Calle 26'},
  completo:{name:'Bogotastraße Ostschleife',sign:'Calle 92',signs:['Calle 92','La Candelaria'],
    region:'Carrera 7 • Whole avenue both ways'}
}
const fields=['x','y','z','slope','bank','heading','curvature','left','right']
const wrap=a=>a-2*Math.PI*Math.round(a/(2*Math.PI))
const decode=text=>new DataView(Uint8Array.from(atob(text),c=>c.charCodeAt(0)).buffer)

// One sample a metre, a lap in all. Position in cm and height in mm as
// differences, then the measured edges, lean and height off the axis, packed
// like the profiles of the stages.
function measure({length,altitude,origin,path,profile}){
  const data=decode(path),built=decode(profile),at=[...origin],rows=[]
  for(let i=0;i<length;i++){
    if(i)for(let k=0;k<3;k++)at[k]+=data.getInt16(6*(i-1)+2*k,true)
    rows.push({x:at[0]/100,z:at[1]/100,y:at[2]/1000+built.getInt16(5*i+3,true)*.001,s:i,
      left:built.getUint8(5*i)*.05,right:built.getUint8(5*i+1)*.05,bank:built.getInt8(5*i+2)*.002})
  }
  const near=i=>rows[(i+length)%length]
  rows.forEach((p,i)=>{
    const a=near(i-2),b=near(i+2)
    p.heading=Math.atan2(b.x-a.x,a.z-b.z)
    if(i)p.heading=rows[i-1].heading+wrap(p.heading-rows[i-1].heading)
    p.slope=(b.y-a.y)/4
  })
  const turn=rows.at(-1).heading+wrap(rows[0].heading-rows.at(-1).heading)-rows[0].heading
  rows.forEach((p,i)=>{p.curvature=wrap(near(i+2).heading-near(i-2).heading)/4})
  rows.push({...rows[0],s:length,heading:rows[0].heading+turn})
  return {rows,turn,altitude}
}
export function circuitTrack(route,index){
  let made
  const get=()=>made??=measure(route),{length}=route
  const sample=s=>{
    const {rows,turn}=get(),lap=Math.floor(s/length),at=s-lap*length
    const i=Math.min(length-1,Math.floor(at)),t=at-i,a=rows[i],b=rows[i+1],p={s}
    for(const k of fields)p[k]=a[k]+(b[k]-a[k])*t
    p.heading+=lap*turn
    return p
  }
  const track={...about[route.id],id:'circuito-'+route.id,circuit:true,andes:true,surface:'asphalt',number:index+1,length,lap:length,
    datum:route.altitude,startAltitude:Math.round(route.altitude),elevation:0,width:route.width,rails:[],views:[],potholes:[],
    twoWay:[-Infinity,Infinity],closed:route.closed??[],splits:[Math.round(length/3),Math.round(length*2/3)],
    sample,edge:(s,side)=>side<0?sample(s).left:sample(s).right,at:s=>s-Math.floor(s/length)*length}
  let notes
  Object.defineProperties(track,{
    points:{enumerable:true,get:()=>get().rows},
    notes:{enumerable:true,get(){
      return notes??=bends(get().rows).map(([s,len,delta,apex])=>{
        const radius=1/Math.max(...track.points.slice(s,s+len+1).map(p=>Math.abs(p.curvature)))
        return {s,len,apex:Math.abs(apex)<.05?0:apex,modifier:apex>.25?'Tightens':apex<-.25?'Opens':'',start:track.points[s].heading,delta,radius,
          dir:delta>0?'right':'left',hairpin:Math.abs(delta)>=125*Math.PI/180,
          severity:radius<33?1:radius<43?2:radius<55?3:radius<78?4:radius<120?5:6}
      })
    }}
  })
  return track
}
export const circuits=circuitRoutes.map(circuitTrack)

// The same circuit as one long road of so many laps, from the grid to the
// chequered flag. The world is still built around a single lap.
export const gridDepth=70
export function raceOf(circuit,laps){
  const {length}=circuit
  return Object.create(circuit,Object.fromEntries(Object.entries({
    length:length*laps,laps,base:circuit,entryLimit:-gridDepth,
    splits:Array.from({length:laps-1},(_,i)=>length*(i+1)),
    notes:Array.from({length:laps},(_,i)=>circuit.notes.map(n=>({...n,s:n.s+i*length}))).flat()
  }).map(([k,value])=>[k,{value,enumerable:true}])))
}
// Two staggered rows, the first car closest to the line.
export const gridPlace=(track,i)=>{
  const s=-5-7.5*i,p=track.sample(s),side=i%2?1:-1
  return {s,offset:side*Math.min(2,(side<0?p.left:p.right)-1.3)}
}
