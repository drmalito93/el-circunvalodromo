import {own} from './variant.js'

// The garage sorts its cars by maker, the first word of each name. A new car
// joins its maker, or opens a new one, without touching this file.
export const brandOf=car=>car.name.split(' ')[0]
// The name without the maker, for lists where the maker is already on screen.
export const modelOf=car=>car.name.slice(brandOf(car).length+1)
export function brandsOf(cars){
  const brands=new Map()
  for(const car of cars){
    const name=brandOf(car)
    if(!brands.has(name))brands.set(name,{name,cars:[]})
    brands.get(name).cars.push(car)
  }
  return [...brands.values()]
}

// The cars that Juan counts as assembled in Colombia: every one of some
// makers, and single models of the rest. The 323 Astina is not among them.
// The Captiva Sport came from Mexico.
const makers=['Renault','Chevrolet','Dodge','Fiat'],models=['mazda-323-hatchback'],imported=['chevrolet-captiva-sport']
export const assembledInColombia=car=>own&&!imported.includes(car.id)&&(makers.includes(brandOf(car))||models.includes(car.id))
