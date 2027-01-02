import {stages} from '../stages.js'

// Checkpoints of the Circunvalar and the Séptima, where Free Roam can set off.
// Metres along each of the full runs. A run cannot start at its own end.
export const places=[
  {id:'calle92',name:'Calle 92',at:{'norte-sur':0,'calle92-caro':0}},
  {id:'calle72',name:'Calle 72',at:{'norte-sur':2400,'sur-norte':9340}},
  {id:'calle53',name:'Calle 53',at:{'norte-sur':4910,'sur-norte':6800}},
  {id:'javeriana',name:'Javeriana',at:{'norte-sur':6100,'sur-norte':5760}},
  {id:'parque',name:'Parque Nacional',at:{'norte-sur':6440,'sur-norte':5170}},
  {id:'calle26',name:'Calle 26',at:{'sur-norte':2480}},
  {id:'monserrate',name:'Monserrate',at:{'norte-sur':9810,'sur-norte':1700}},
  {id:'candelaria',name:'La Candelaria',at:{'sur-norte':0}},
  {id:'usaquen',name:'Usaquén',at:{'calle92-caro':2800,'caro-calle92':18745}},
  {id:'calle170',name:'Calle 170',at:{'calle92-caro':8815,'caro-calle92':12745}},
  {id:'torca',name:'Torca',at:{'calle92-caro':13760,'caro-calle92':7805}},
  {id:'caro',name:'La Caro',at:{'caro-calle92':0,'autopista-yerbabuena':0}},
  {id:'yerbabuena',name:'Alto de Yerbabuena',at:{'yerbabuena-autopista':0}}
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
  {land:'norte',name:'Alto de la Cuchilla',x:-3960,z:-11608,peak:true},{land:'norte',name:'Guatavita',x:-1518,z:-1070},{land:'norte',name:'Guasca',x:3521,z:-8150},
  {land:'calera',name:'Alto de la Cuchilla',x:-11437,z:9377,peak:true},{land:'calera',name:'Guasca',x:-3741,z:12261},
  {land:'calera',name:'La Calera',x:6424,z:-3816},{land:'calera',name:'Embalse de San Rafael',x:8973,z:-5510},{land:'calera',name:'Patios',x:11046,z:-10119},
  {land:'septima',name:'Calle 92',x:1135,z:-10559},{land:'septima',name:'Usaquén',x:-98,z:-8024},{land:'septima',name:'Calle 170',x:-1141,z:-2368},
  {land:'septima',name:'Torca',x:-535,z:2348},{land:'septima',name:'La Caro',x:-667,z:10000},
  {land:'norte',name:'Sesquilé',x:-5228,z:11236},{land:'norte',name:'Embalse de Tominé',x:-1915,z:3563},
  {land:'yerbabuena',name:'Castillo Marroquín',x:4715,z:1893},{land:'yerbabuena',name:'Alto de Yerbabuena',x:879,z:1633,peak:true},
  {land:'yerbabuena',name:'El Salitre',x:-5357,z:-2382},
  {land:'tocancipa',name:'Castillo Marroquín',x:10220,z:-6110},{land:'tocancipa',name:'Briceño',x:2582,z:2715},{land:'tocancipa',name:'Tocancipá',x:-2511,z:4729},{land:'tocancipa',name:'Gachancipá',x:-6250,z:7800},{land:'tocancipa',name:'Peaje El Roble',x:-10440,z:12490},{land:'tocancipa',name:'Sesquilé',x:-14900,z:15100},
  ...['calle92','calle72','javeriana','candelaria'].map(id=>{
    const {name,at}=places.find(place=>place.id===id),[way,s]=Object.entries(at)[0]
    return {name,way,s}
  })
].map(({way,s,...place})=>{
  if(!way)return place
  const track=stages.find(t=>t.id===way)
  return track?{...place,...(({x,z})=>({x,z}))(track.sample(s))}:null
}).filter(Boolean)
