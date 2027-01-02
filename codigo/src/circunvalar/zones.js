// The time trial, zone by zone. A stage that is in no zone stays out of it.
// A new road adds its stages to `definitions` in stage.js, as a cut of a longer
// run below, or to hillStages.js, and then gets a zone here.

// Metres along the run named in `of`. Both ends lie on a straight.
export const cuts=[
  {id:'calle92-calle72',of:'norte-sur',from:0,to:2400,name:'Calle 92 – Calle 72',sign:'Calle 72',signs:['Calle 85','Calle 72'],
    region:'Southbound • Rosales'},
  {id:'calle72-calle92',of:'sur-norte',from:9340,to:11700,name:'Calle 72 – Calle 92',sign:'Calle 92',signs:['Calle 85','Calle 92'],
    region:'Northbound • Rosales'},
  {id:'calle72-javeriana',of:'norte-sur',from:2400,to:6320,name:'Calle 72 – Javeriana',sign:'Javeriana',signs:['Calle 53','Javeriana'],
    region:'Southbound • Chapinero Alto'},
  {id:'javeriana-calle72',of:'sur-norte',from:5340,to:9340,name:'Javeriana – Calle 72',sign:'Calle 72',signs:['Calle 53','Calle 72'],
    region:'Northbound • Chapinero Alto'},
  {id:'monserrate-candelaria',of:'norte-sur',from:9810,to:11770,name:'Monserrate – La Candelaria',sign:'La Candelaria',signs:['Externado','La Candelaria'],
    region:'Southbound • Externado • Egipto'},
  {id:'candelaria-monserrate',of:'sur-norte',from:0,to:1680,name:'La Candelaria – Monserrate',sign:'Monserrate',signs:['Externado','Monserrate'],
    region:'Northbound • Externado • Egipto'},
  {id:'monserrate-parque',of:'sur-norte',from:1700,to:5170,name:'Monserrate – Parque Nacional',sign:'Parque Nacional',signs:['Calle 26','Parque Nacional'],
    region:'Northbound • Carrera 1 • Calle 26'}
]
export const zones=[
  {id:'norte',name:'North',about:'Calle 92 · Calle 72 · Javeriana',
    stages:['javeriana-calle92','calle92-javeriana','calle92-calle72','calle72-calle92','calle72-javeriana','javeriana-calle72']},
  {id:'centro',name:'Downtown',about:'Parque Nacional · Monserrate · La Candelaria',
    stages:['circunvalar','candelaria-javeriana','javeriana-candelaria','monserrate-parque','monserrate-candelaria','candelaria-monserrate']},
  {id:'completa',name:'Whole avenue',about:'Calle 92 · La Candelaria',stages:['norte-sur','sur-norte']},
  {id:'septima',name:'Septimazo',about:'Carrera Séptima · Calle 92 · Usaquén · Calle 170 · La Caro',
    stages:['calle92-calle170','calle170-caro','calle92-caro','caro-calle92','caro-calle170','calle170-calle92']},
  {id:'choachi',name:'To Choachí',about:'Bogotá · Las Monas · Choachí',
    stages:['choachi-1','choachi-2','choachi-3','choachi-4','choachi-5','lasmonas-bogota']},
  {id:'filo',name:'The ridge',about:'Guadalupe · El Verjón · Camino Viejo',
    stages:['guadalupe-bogota','virgen-lasmonas','viejo-silverio','viejo-colombia86','virgen-viejo']},
  {id:'calera',name:'Towards La Calera',about:'Patios · La Calera · Guasca · La Cuchilla',
    stages:['patios-calera','calera-guasca','salitre-cuchilla','cuchilla-salitre','guasca-calera','calera-patios']},
  {id:'yerbabuena',name:'Altos de Yerbabuena',about:'Autopista Norte · Castillo Marroquín · El Salitre',
    stages:['autopista-yerbabuena','yerbabuena-salitre','autopista-salitre','salitre-autopista','salitre-yerbabuena','yerbabuena-autopista']},
  {id:'tocancipa',name:'Autopista Norte',about:'La Caro · Briceño · Tocancipá · Sesquilé',
    stages:['caro-briceno','briceno-tocancipa','caro-tocancipa','tocancipa-sesquile','briceno-sesquile','sesquile-briceno','sesquile-tocancipa','tocancipa-caro','tocancipa-briceno','briceno-caro']},
  {id:'cuchilla',name:'Páramo de la Cuchilla',about:'Autopista · Guatavita · Guasca · La Cuchilla',
    stages:['autopista-guatavita','guatavita-guasca','guasca-cuchilla','cuchilla-guasca','guasca-guatavita','guatavita-autopista']}
]
export const zoneOf=track=>zones.findIndex(zone=>zone.stages.includes(track.id))
