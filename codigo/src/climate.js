// The race director chooses one of these skies. Quantities in the wetness
// and rain channels control the road condition and the current shower separately.
export const weatherProfiles={
  balea:{
    name:'Mountain drizzle',air:8,wetness:.92,rain:.45,wind:2.9,
    sun:1.87,sunColor:0xfff0d7,sky:0xc2d7e8,ground:0x9b8a73,bounce:1.18,environment:.49,
    fog:0x9daeb7,density:.00079,shaft:.073,leaf:1.01,lamps:.86
  },
  santa:{
    name:'Forest rain',air:13,wetness:1,rain:.86,wind:1.44,
    sun:1.42,sunColor:0xfff5e6,sky:0xe2e9f2,ground:0x9b865e,bounce:1.15,environment:.285,
    fog:0x939998,density:.008,shaft:.077,leaf:.91,lamps:.86
  },
  bicaz:{
    name:'Clearing skies',air:15,wetness:.33,rain:0,wind:1.04,
    sun:3.98,sunColor:0xffeed4,sky:0xb8d1f6,ground:0x9b947a,bounce:1.04,environment:.33,
    fog:0x98b4ca,density:.0019,shaft:.37,leaf:1.07,lamps:.63
  },
  dobrogea:{
    name:'Dry crosswind',air:27,wetness:0,rain:0,wind:4.7,loess:true,
    sun:4.67,sunColor:0xffe6c6,sky:0xc2dcff,ground:0xc29d67,bounce:1.26,environment:.41,
    fog:0xc0cfdd,density:.00041,shaft:.19,leaf:1.14,lamps:.11
  },
  circunvalar:{
    name:'Clear morning',air:14,wetness:0,rain:0,wind:1.6,
    sun:3.75,sunColor:0xffecd2,sky:0xc3d6f2,ground:0x9a9478,bounce:1.24,environment:.37,
    fog:0xb4c0cc,density:.00024,shaft:.2,leaf:1.1,lamps:.17,azure:1
  },
  // The avenue is a drained city road on modern tyres. `slick` scales the grip
  // lost to a wet surface, and `standing` the depth of water lying on it.
  avenueShower:{
    name:'Rain over the hills',air:11,wetness:1,rain:.9,slick:.5,standing:.3,wind:2.1,
    sun:1.35,sunColor:0xeef3fa,sky:0xc4d2e0,ground:0x8b8c80,bounce:1.12,environment:.3,
    fog:0x95a0a8,density:.0014,shaft:.05,leaf:.96,lamps:.9,overcast:.85
  },
  avenueNight:{
    name:'Clear night',air:9,wetness:0,rain:0,wind:1.1,night:true,street:1,
    sun:.2,sunColor:0xa9c0ea,sky:0x5a6c94,ground:0x4a3d2e,bounce:.3,environment:.05,
    fog:0x15181f,density:.0005,shaft:.01,leaf:.24,lamps:3.1
  },
  avenueNightRain:{
    name:'Night rain',air:8,wetness:1,rain:.6,slick:.5,standing:.3,wind:1.9,night:true,street:1,
    sun:.07,sunColor:0xa9c0ea,sky:0x64708c,ground:0x51443a,bounce:.32,environment:.05,
    fog:0x1b1d23,density:.0017,shaft:.01,leaf:.24,lamps:3.3,overcast:1
  },
  avenueDusk:{
    name:'Sunset',air:15,wetness:0,rain:0,wind:1.5,street:.5,sunAt:[136,29,-34],
    sun:3.1,sunColor:0xff9a4d,sky:0x8f8fb4,ground:0x7a5a48,bounce:.74,environment:.17,
    fog:0xa07a68,density:.00036,shaft:.3,leaf:.62,lamps:1.1
  },
  // Cloud lies on the high moor. The road is damp, not flooded.
  hillMist:{
    name:'Mist on the páramo',air:7,wetness:.35,rain:0,slick:.5,standing:.2,wind:1.7,
    sun:1.5,sunColor:0xf1f3f2,sky:0xc9d3da,ground:0x86876f,bounce:1.1,environment:.33,
    fog:0xb4bdc0,density:.0085,shaft:.06,leaf:.97,lamps:.7,overcast:.6
  },
  hillMorning:{
    name:'Dry morning in the hills',air:11,wetness:0,rain:0,wind:2.4,
    sun:4.05,sunColor:0xffe9c8,sky:0xbdd3f4,ground:0xa08f68,bounce:1.24,environment:.38,
    fog:0xb6c3d0,density:.0005,shaft:.22,leaf:1.1,lamps:.15
  },
  // Clear in the valley of Guasca. Above 2,900 m the road enters the cloud
  // that lies on the páramo de la Cuchilla.
  cuchilla:{
    name:'Clouds on the páramo',air:10,wetness:0,rain:0,wind:2.2,
    sun:3.7,sunColor:0xffefd8,sky:0xbfd1ec,ground:0x958a68,bounce:1.22,environment:.37,
    fog:0xb7c2ca,density:.0005,shaft:.18,leaf:1.06,lamps:.3,overcast:.25,
    cloud:{from:2900,full:3240,density:.0042,sun:1.7}
  },
  apuseni:{
    name:'Late sunshine',air:21,wetness:0,rain:0,wind:1.85,
    sun:4.26,sunColor:0xffdeaa,sky:0xc7d7f0,ground:0xb89c75,bounce:1.18,environment:.36,
    fog:0xafb6bf,density:.00136,shaft:.35,leaf:1.13,lamps:.17
  }
}
// La Candelaria is driven after dark, once dry and once in the rain. Another
// shower crosses the northern half on the way south. Northbound, the runs to
// Calle 92 have the sun going down over the city on the left.
const avenue={
  'javeriana-candelaria':'avenueNight',
  'candelaria-javeriana':'avenueNightRain',
  'calle92-javeriana':'avenueShower',
  'javeriana-calle92':'avenueDusk',
  'sur-norte':'avenueDusk',
  // Rally Frailejones: mist over the moor, dust on the old road, sunset on the
  // way up to Guadalupe, a cold night for the Canelazo and a wet park.
  'rally-paramo':'hillMist',
  'rally-camino-viejo':'hillMorning',
  'rally-guadalupe':'avenueDusk',
  'rally-canelazo':'avenueNight',
  'rally-parque':'avenueShower',
  'calle72-calle92':'avenueNight',
  'calle72-javeriana':'avenueDusk',
  'javeriana-calle72':'avenueShower',
  'monserrate-candelaria':'avenueDusk',
  'monserrate-parque':'avenueNight',
  // The long descent to Bogotá has the sun going down over the city ahead.
  'lasmonas-bogota':'avenueDusk',
  'choachi-3':'avenueShower',
  'viejo-silverio':'avenueDusk',
  // North of the savannah. The sun goes down over the reservoir of Tominé.
  'guasca-cuchilla':'cuchilla',
  'cuchilla-guasca':'cuchilla',
  'autopista-guatavita':'hillMorning',
  'guasca-guatavita':'hillMorning',
  'guatavita-autopista':'avenueDusk',
  'calle92-calle170':'hillMorning',
  'caro-calle92':'avenueDusk',
  'patios-calera':'hillMorning',
  'calera-guasca':'hillMorning',
  'salitre-cuchilla':'cuchilla',
  'cuchilla-salitre':'cuchilla',
  'calera-patios':'avenueDusk',
  'autopista-yerbabuena':'hillMorning',
  'autopista-salitre':'hillMorning',
  'yerbabuena-autopista':'avenueDusk',
  'salitre-autopista':'avenueDusk',
  'caro-tocancipa':'hillMorning',
  'caro-briceno':'hillMorning',
  'tocancipa-caro':'avenueDusk',
  'briceno-caro':'avenueDusk',
  'briceno-tocancipa':'avenueDusk',
  'tocancipa-briceno':'hillMorning',
  'tocancipa-sesquile':'hillMorning',
  'sesquile-briceno':'hillMorning',
  'sesquile-tocancipa':'avenueDusk'
}
// Free Roam lets the driver pick the sky. Every other event has its own.
let chosen=null
export function chooseWeather(name=null,track=null){
  chosen=null
  chosen=typeof name==='object'&&name?name:weatherProfiles[name]??(track&&localWeather(track))
}
export function localWeather(track){
  if(chosen&&track.andes)return chosen
  return weatherProfiles[track.andes?avenue[track.id]||'circunvalar':track.id]||weatherProfiles.apuseni
}

// Keep the shadow camera and all static light bakes on the same bearing.
export function sunVector(track){
  if(track.layby)return [-11,49,26]
  const {sunAt}=localWeather(track)
  if(sunAt)return sunAt
  if(track.id==='balea')return [-77,94,-90]
  if(track.id==='santa')return [16.5,31,-153]
  if(track.id==='bicaz')return [-59,87,98]
  if(track.id==='dobrogea')return [117,75,-74]
  return [-119,49,-65]
}
