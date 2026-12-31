import {leaving} from './circunvalar/autopista.js'

// The roads that NO VECI is driven on. The avenue is two stages, one for each
// carriageway. The road to Choachí is one road for both directions, cut into
// legs, the stages choachi-1 to choachi-5. A run carries on from one leg to the
// next, and each road has a board of its own. The climb to Patios is one road
// for both directions too, with a stage for each, and turns around at its ends.
// So does the Carrera Séptima, with two carriageways in the south and in La Caro
// and one road for both directions in between. The last one goes along the Autopista
// Norte by La Caro, which is one way, and climbs to Yerbabuena as far as the asphalt goes.
export const roads=['avenue','choachi','patios','septima','yerbabuena']
// Where the game keeps the best score of each road.
export const bestKey=road=>road==='avenue'?'hesi':'hesi.'+road
export const boardName={avenue:'NO VECI',choachi:'NO VECI Curva Ciega',patios:'NO VECI Patios',septima:'NO VECI Septimazo',yerbabuena:'NO VECI Autopista Norte'}
const avenue=['norte-sur','sur-norte'],patios=['calle92-patios','patios-calle92'],septima=['calle92-caro','caro-calle92'],yerbabuena=['autopista-yerbabuena','yerbabuena-autopista']
export const wayBack=Object.fromEntries([avenue,patios,septima,yerbabuena].flatMap(([a,b])=>[[a,b],[b,a]]))
export const legOf=track=>Number(/^choachi-(\d+)$/.exec(track?.id)?.[1]??0)
export const roadOf=track=>legOf(track)?'choachi':patios.includes(track?.id)?'patios':track?.land==='septima'?'septima':yerbabuena.includes(track?.id)?'yerbabuena':'avenue'
export const legs=stages=>stages.filter(legOf).sort((a,b)=>legOf(a)-legOf(b))
export const openRoads=stages=>roads.filter(road=>road==='avenue'||stages.some(t=>roadOf(t)===road))
const built=(ids,stages)=>ids.filter(id=>stages.some(t=>t.id===id))
// Every place to set off from, in the order of the menu. Free Roam leaves out Patios and Choachí.
export const ways=(stages,mode)=>[...avenue,...built(septima,stages),...built(yerbabuena,stages),...mode==='hesi'?[...built(patios,stages),...legs(stages).map(t=>t.id)]:[]]
export const nextLeg=(stages,track)=>legs(stages).find(t=>legOf(t)===legOf(track)+1)

// The same road, driven the other way.
export function mirrored(track){
  const {length}=track
  return {id:track.id+'-back',length,mirror:true,datum:track.datum,twoWay:[-Infinity,Infinity],
    sample(s){
      const p=track.sample(length-s)
      return {...p,s,heading:p.heading+Math.PI,slope:-p.slope,bank:-p.bank,curvature:-p.curvature,left:p.right,right:p.left}
    }}
}
// The stage of the other direction, along the same asphalt. At the toll of
// Patios each direction has its own side of the island.
const facing=({id,length,datum,sample})=>({id,length,datum,sample,mirror:true,twoWay:[-Infinity,Infinity]})
// By La Caro both stages follow one line, and these metres of the two add up to
// the same everywhere: up to the turn it is the Autopista, one way, and the way
// down leaves the stage there.
const turnOff=1330,wayOut=5284
// What the traffic of the driver's own direction drives on.
export const alongside=track=>track.id===yerbabuena[1]?leaving(track,wayOut):
  track.id===yerbabuena[0]?{id:track.id,length:track.length,datum:track.datum,land:track.land,sample:track.sample,twoWay:[turnOff,track.twoWay[1]]}:track
// What the traffic that comes the other way drives on.
export const oncoming=(stages,track)=>{
  const road=roadOf(track),other=stages.find(t=>t.id===wayBack[track.id])
  if(road==='yerbabuena'){
    const sum=stages.find(t=>t.id===yerbabuena[0]).length
    return {...alongside(other),facing:s=>sum-s}
  }
  return road==='choachi'?mirrored(track):road==='patios'?facing(other):other
}
// Where a driver who turns around, or gets to the end, goes on: the stage and the
// place on it. `at` is the driver's place along the other direction. The Autopista
// is one way, so it can only be joined at its beginning.
export function turned(stages,track,at){
  const other=stages.find(t=>t.id===wayBack[track.id])
  if(track.id===yerbabuena[0]&&at>other.length)return {track,s:0}
  if(track.id===yerbabuena[1]&&at<turnOff+150)return {track:other,s:0}
  return {track:other,s:Math.max(0,Math.min(other.length-60,at))}
}
