// The two speed cameras on the long straight of Chapinero, one at each end,
// for whoever is leaving it. The game and the server that checks the readings
// (server/traps.js) share these numbers. Speeds are tenths of km/h.
export const traps={
  'norte-sur':{way:'south',s:5175},
  'sur-norte':{way:'north',s:7105}
}
export const ways=['south','north']
// Slower than this is no feat.
export const leastSpeed=600
// A reading comes with the speed at each of these metres before the camera.
export const marks=Array.from({length:10},(_,i)=>400-40*i)
export const markStep=40
