import {stages} from '../stages.js'

// Checkpoints of the avenue, where Free Roam can set off. Metres along each
// of the two full runs. A run cannot start at its own end.
export const places=[
  {id:'calle92',name:'Calle 92',at:{'norte-sur':0}},
  {id:'calle72',name:'Calle 72',at:{'norte-sur':2400,'sur-norte':9340}},
  {id:'calle53',name:'Calle 53',at:{'norte-sur':4910,'sur-norte':6800}},
  {id:'javeriana',name:'Javeriana',at:{'norte-sur':6100,'sur-norte':5760}},
  {id:'parque',name:'Parque Nacional',at:{'norte-sur':6440,'sur-norte':5170}},
  {id:'calle26',name:'Calle 26',at:{'sur-norte':2480}},
  {id:'monserrate',name:'Monserrate',at:{'norte-sur':9810,'sur-norte':1700}},
  {id:'candelaria',name:'La Candelaria',at:{'sur-norte':0}}
]
export const placesOf=way=>places.filter(place=>place.at[way]!==undefined)
  .sort((a,b)=>a.at[way]-b.at[way]).map(({id,name,at})=>({id,name,s:at[way]}))
export const placeOf=(way,id)=>placesOf(way).find(place=>place.id===id)??placesOf(way)[0]

// What the map names to find your way, besides the ends of a stage.
export const landmarks=[
  {name:'Monserrate',x:-576,z:-2435,peak:true},
  {name:'Guadalupe',x:-798,z:-3982,peak:true},
  {name:'Las Monas',x:-3255,z:-3610},{name:'Colombia 86',x:-6189,z:-6826},{name:'La Chorrera',x:-13187,z:-7528},
  {name:'Choachí',x:-15097,z:-11250},{name:'La Virgen',x:-5393,z:1380},{name:'Alto de Silverio',x:-4706,z:-426},
  ...['calle92','calle72','javeriana','candelaria'].map(id=>{
    const {name,at}=places.find(place=>place.id===id),[way,s]=Object.entries(at)[0]
    return {name,way,s}
  })
].map(({way,s,...place})=>{
  if(!way)return place
  const track=stages.find(t=>t.id===way)
  return track?{...place,...(({x,z})=>({x,z}))(track.sample(s))}:null
}).filter(Boolean)
