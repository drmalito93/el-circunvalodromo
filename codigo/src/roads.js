// The roads that NO VECI is driven on. The avenue is two stages, one for each
// carriageway. The road to Choachí is one road for both directions, cut into
// legs, the stages choachi-1 to choachi-5. A run carries on from one leg to the
// next, and each road has a board of its own. The climb to Patios is one road
// for both directions too, with a stage for each, and turns around at its ends.
// So does the Carrera Séptima, with two carriageways in the south and in La Caro
// and one road for both directions in between.
export const roads=['avenue','choachi','patios','septima']
// Where the game keeps the best score of each road.
export const bestKey=road=>road==='avenue'?'hesi':'hesi.'+road
export const boardName={avenue:'NO VECI',choachi:'NO VECI Curva Ciega',patios:'NO VECI Patios',septima:'NO VECI Septimazo'}
const avenue=['norte-sur','sur-norte'],patios=['calle92-patios','patios-calle92'],septima=['calle92-caro','caro-calle92']
export const wayBack=Object.fromEntries([avenue,patios,septima].flatMap(([a,b])=>[[a,b],[b,a]]))
export const legOf=track=>Number(/^choachi-(\d+)$/.exec(track?.id)?.[1]??0)
export const roadOf=track=>legOf(track)?'choachi':patios.includes(track?.id)?'patios':track?.land==='septima'?'septima':'avenue'
export const legs=stages=>stages.filter(legOf).sort((a,b)=>legOf(a)-legOf(b))
export const openRoads=stages=>roads.filter(road=>road==='avenue'||stages.some(t=>roadOf(t)===road))
const built=(ids,stages)=>ids.filter(id=>stages.some(t=>t.id===id))
// Every place to set off from, in the order of the menu. Free Roam keeps to the two avenues.
export const ways=(stages,mode)=>[...avenue,...built(septima,stages),...mode==='hesi'?[...built(patios,stages),...legs(stages).map(t=>t.id)]:[]]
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
// What the traffic that comes the other way drives on.
export const oncoming=(stages,track)=>{
  const road=roadOf(track),other=stages.find(t=>t.id===wayBack[track.id])
  return road==='choachi'?mirrored(track):road==='patios'?facing(other):other
}
