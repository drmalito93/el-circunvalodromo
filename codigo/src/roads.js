// The roads that NO VECI is driven on. The avenue is two stages, one for each
// carriageway. The road to Choachí is one road for both directions, cut into
// legs, the stages choachi-1 to choachi-5. A run carries on from one leg to the
// next, and each road has a board of its own.
export const roads=['avenue','choachi']
// Where the game keeps the best score of each road.
export const bestKey=road=>road==='avenue'?'hesi':'hesi.'+road
export const boardName={avenue:'NO VECI',choachi:'NO VECI Curva Ciega'}
export const wayBack={'norte-sur':'sur-norte','sur-norte':'norte-sur'}
export const legOf=track=>Number(/^choachi-(\d+)$/.exec(track?.id)?.[1]??0)
export const roadOf=track=>legOf(track)?'choachi':'avenue'
export const legs=stages=>stages.filter(legOf).sort((a,b)=>legOf(a)-legOf(b))
export const openRoads=stages=>roads.filter(road=>road==='avenue'||legs(stages).length)
// Every place to set off from, in the order of the menu.
export const ways=(stages,mode)=>[...Object.keys(wayBack),...mode==='hesi'?legs(stages).map(t=>t.id):[]]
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
// What the traffic that comes the other way drives on.
export const oncoming=(stages,track)=>roadOf(track)==='choachi'?mirrored(track):stages.find(t=>t.id===wayBack[track.id])
