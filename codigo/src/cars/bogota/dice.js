const gravity=9.81
const clamp=(v,limit)=>Math.max(-limit,Math.min(limit,v))

/** Swings the pair of furry dice like a pendulum, against the car's own push.
 * `time` is in seconds. A jump or a rewind leaves them hanging still. */
export function dangle(dice,length=.13){
  const at=[0,0],speed=[0,0]
  let last=null
  return ({time=0,lateral=0,forward=0,roll=0,pitch=0}={})=>{
    if(!dice)return
    let left=last===null?0:time-last
    last=time
    if(left<0||left>.25){
      at.fill(0);speed.fill(0);left=0
    }
    const pull=[clamp(-lateral/gravity,1.1)-roll,clamp(forward/gravity,1.1)-pitch]
    while(left>1e-6){
      const dt=Math.min(left,1/120)
      left-=dt
      for(const i of [0,1]){
        speed[i]+=(gravity/length*(Math.atan(pull[i])-at[i])-2.4*speed[i])*dt
        at[i]=clamp(at[i]+speed[i]*dt,.9)
      }
    }
    // Hanging down, a positive turn about X throws them back.
    dice.rotation.set(-at[1],0,at[0])
  }
}
