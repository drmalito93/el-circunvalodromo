// What Juan has to say about each car, in his own words. They stay in Spanish
// in both languages. A key covers every id that starts with it.
export const slogans={
  'bmw-2002':'¿Te lo compró tu papá?',
  'renault-logan':'El Logangod, nada le gana',
  'renault-twingo':'El TwinG.O.A.T',
  'kia-carens':'La mamavan de Yarix',
  'kia-picanto-taxi':'Por allá no voy!',
  'chevrolet-swift':'EL MATAGOMELOS',
  'chevrolet-corsa':'Lo tiene engallado',
  'dodge-dart':'Tremenda lancha colombogringa',
  'chevrolet-captiva-sport':'Me la recomendó el Mecánico',
  'chevrolet-sprint':'La gasolina está cara',
  'nissan-sentra-coupe':'El carro de Peñix',
  'nissan-sentra':'Sentra, sentra el agua, sentra el ruido',
  'mazda-323-hatchback':'Made in Bogotá',
  'renault-duster':'Servicio especial',
  'renault-4':'El amigo fiel',
  'renault-9':'El Nalgas de Pipe',
  '1300-17':'¿Sumercé hace acarreos?',
  '1300-break':'¿A cómo el merengón?',
  'mazda-mx5':'Severa Flor!',
  'mazda-323f':'El cola de pato',
  'mercedes-w123':'Que elegancia la de Francia',
  'chevrolet-monza':'Severa nave veci',
  'renault-18':'Lo tengo como una uvita',
  'subaru-leone':'La constelación',
  'toyota-hilux':'La Invencible',
  'toyota-corolla-cross':'El helado de Vainilla',
  'toyota-fj40':'TOYOTA ES TOYOTA HERMANO',
  'toyota-prado':'Usted no sabe quién soy yo',
  'chevrolet-aveo':'Chancletéelo',
  'renault-12-gordini':'¿Seguro que está stock?',
  'chevrolet-spark':'Lance la pokebola',
  'fiat-147':'Soy de Venecia, el barrio',
  'fiat-750z':'TOPOLINO, un recuerdo Yugoslavo',
  'volkswagen-escarabajo':'El Vocho mexicano',
  'international-4300':'Gasimba',
  'volvo-b215rh':'Híbrido: Funciona con diesel e impuestos',
  'nissan-march':'El Marchserati',
  'toyota-fj73-palomo':'El Palomo del Cacique',
  'toyota-land-cruiser-78':'La Monjita',
  'lada-niva':'De Rusia con amor'
}
export const sloganOf=car=>slogans[Object.keys(slogans).find(key=>car.id===key||car.id.startsWith(key+'-'))]
export function sloganBanner(car){
  const words=sloganOf(car)
  return words?`<p class="slogan" lang="es" role="status">${words}</p>`:''
}
