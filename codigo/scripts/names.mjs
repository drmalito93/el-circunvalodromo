// Names of every stage, circuit and car, by the keys that src/meter.js sends.
export async function names(){
  const {stages}=await import('../src/stages.js')
  const {circuits}=await import('../src/circunvalar/circuits.js')
  const {cars}=await import('../src/cars/index.js')
  const {timesKey}=await import('../src/timing.js')
  return {stages:Object.fromEntries([...stages,...circuits].map(one=>[one.id,one.name])),
    cars:Object.fromEntries(cars.map(car=>[timesKey(car).slice('times.'.length),car.name]))}
}
