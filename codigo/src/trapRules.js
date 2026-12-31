// The speed cameras: two on the long straight of Chapinero and one at each end for
// whoever is leaving it, and one on the Autopista Norte by La Caro, that is one way. The game and the server that checks the readings
// (server/traps.js) share these numbers. Speeds are tenths of km/h.
export const traps={
  'norte-sur':{way:'south',s:5175},
  'sur-norte':{way:'north',s:7105},
  'autopista-yerbabuena':{way:'autopista',s:880}
}
export const ways=Object.values(traps).map(t=>t.way)
// Each road has a ranking of its own, for all its cameras together.
export const sites={chapinero:['south','north'],autopista:['autopista']}
export const siteOf=way=>Object.keys(sites).find(site=>sites[site].includes(way))
// Slower than this is no feat.
export const leastSpeed=600
// A reading comes with the speed at each of these metres before the camera.
export const marks=Array.from({length:10},(_,i)=>400-40*i)
export const markStep=40
