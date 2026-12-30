// Checks a submitted run without simulating it. The game sends the same
// compact path it keeps for the ghost (see packLine in src/timing.js). A
// made-up time needs a made-up path that starts at the line, reaches the
// finish and never moves faster than a car can.
const rate=120,maxPoints=50000,poseBytes=9
const topSpeed=65,launch=14,back=-40,jump=120
// The game logs a pose on every eighth tick, see landmark in src/replay.js.
const beat=8
// The ceiling laps the centreline. Good drivers straighten linked bends over
// the whole road and pass it by a quarter for a while. Weigh each metre by how
// far it is over. The quickest real runs add up to 2.4 % of a stage, and the
// same runs one eighth faster to between 4 and 7 %.
const slack=.035
// Progress is measured along the centreline. On the inside of a bend a car
// gains more of it than it travels, see the .7 in src/physics.js.
const inside=.7

function decode(text){
  const raw=atob(text),bytes=new Uint8Array(raw.length)
  for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
  return bytes
}

// Returns the reason a run is refused, or nothing when it is believable.
// `where` learns how far along the stage it was, in metres.
export function refuse(points,ms,stage,where={}){
  if(!Number.isInteger(ms)||ms<stage.fastest||ms>1800000)return 'time'
  if(typeof points!=='string'||points.length>4*Math.ceil(maxPoints*17/3))return 'line'
  let bytes
  try{bytes=decode(points)}catch{return 'line'}
  const data=new DataView(bytes.buffer),long=(data,i)=>data.getUint8(i)*65536+data.getUint16(i+1)
  let tick=0,cm=500,penalty=0,count=0,fast=0,windowTick=0,windowCm=500,over=0,strayed=false,wild=false
  const stop=reason=>{where.s=Math.round(cm/100-5);return reason}
  const ceiling=stage.ceiling.split(' ')
  for(let k=0;k<bytes.length;count++){
    if(count>=maxPoints)return stop('line')
    const from=[tick,cm,penalty],dt=bytes[k++]
    if(dt){
      if(!count||k+2+poseBytes>bytes.length)return stop('line')
      tick+=dt;cm+=data.getInt16(k)
      k+=2
    }else{
      if(k+7+poseBytes>bytes.length)return stop('line')
      tick=long(data,k);cm=long(data,k+3);penalty=bytes[k+6]*5
      k+=7
    }
    const offset=data.getInt16(k)
    k+=poseBytes
    if(offset!==-32768&&Math.abs(offset)>(stage.width+4)*1000)return stop('line')
    if(!count){
      // Someone who recovers on the line starts with that time already added.
      if(tick||cm!==500)return stop('line')
      continue
    }
    const gap=(tick-from[0])/rate,metres=(cm-from[1])/100
    if(gap<0||penalty<from[2]||!gap&&penalty===from[2])return stop('line')
    if(penalty>from[2]){
      // A recovery puts the car back on the road close to where it left.
      if(metres>jump)return stop('jump')
      windowTick=tick;windowCm=cm;fast=0;strayed=wild=false
      continue
    }
    strayed||=offset===-32768
    if(gap>.1)return stop('gap')
    // Squeezing the clock of a real path moves its poses off the beat.
    if(Math.floor((tick-1)/beat)>Math.floor(from[0]/beat))return stop('clock')
    if(metres>topSpeed*gap+.6)return stop('speed')
    // Compare half-second averages, so one bump doesn't count as a launch.
    if(tick-windowTick>=rate/2){
      const span=(tick-windowTick)/rate,speed=(cm-windowCm)/100/span
      if(speed>topSpeed||speed<back)return stop('speed')
      // Off the road the same car gains even more, and the step from one to
      // the other looks like a launch. Only the ceiling applies there.
      const loose=strayed||wild
      if(!loose&&speed*inside-fast>launch*span+2)return stop('speed')
      const limit=ceiling[Math.min(ceiling.length-1,Math.max(0,Math.floor((cm/100-5)/25)))]
      over+=Math.max(0,speed*3.6*(loose?inside:1)/limit-1)*speed*span
      if(over>stage.length*slack)return stop('bends')
      fast=Math.max(0,speed);windowTick=tick;windowCm=cm
      wild=strayed;strayed=false
    }
  }
  if(count<2||Math.abs(cm/100-5-stage.length)>.011)return stop('finish')
  if(Math.abs(tick/rate*1000+penalty*1000-ms)>1)return stop('time')
}
