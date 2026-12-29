// The arithmetic of a NO VECI score, shared by the game and by the server
// that checks it (server/scores.js).
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
export const patience=8,topMultiplier=10,pace=50
export const grades=[
  {gap:.55,points:300,raise:.5,name:'Shaved it!'},
  {gap:1.1,points:150,raise:.25,name:'Close pass'},
  {gap:3,points:50,raise:.1,name:'Pass'}
]
// Points for each second at this speed, before the multiplier.
export const cruise=speed=>Math.max(0,speed-pace)*.5
export const passPoints=(grade,speed,oncoming,multiplier)=>
  Math.round(grade.points*clamp(speed/80,.6,2)*(oncoming?1.5:1)*multiplier/5)*5
export const raise=(multiplier,grade)=>Math.min(topMultiplier,+(multiplier+grade.raise).toFixed(2))
// Shorter runs are not worth a line on the board.
export const leastPoints=100
// What a run writes down for each pass: tenths of a second since the run
// began, km/h, grade, and whether the car came the other way.
export const passFields=4,mostPasses=20000
