// What can be chosen for a race on a circuit. The server reads this too, so
// nothing heavy may be imported here.
export const hours=['morning','midday','sunset','night']
export const weathers=['clear','rain','mist']
export const rivalries=['even','same']
export const levelNames=['easy','medium','hard','expert']
export const mostLaps=10
// The race of a live room in one word, such as
// circuito-parque~2~night~rain~even~medium
export const roomKey=pick=>[pick.circuit,pick.laps,pick.hour,pick.weather,pick.rivals,pick.level].join('~')
export function readRoom(key){
  const [circuit,laps,hour,weather,rivals,level,...more]=String(key).split('~')
  if(more.length||!/^circuito-[a-z]+$/.test(circuit)||!/^([1-9]|10)$/.test(laps)||+laps>mostLaps||!hours.includes(hour)||!weathers.includes(weather)||
    !rivalries.includes(rivals)||!levelNames.includes(level))return null
  return {circuit,laps:+laps,hour,weather,rivals,level}
}
