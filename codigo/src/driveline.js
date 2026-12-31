import {groundAt} from './surface.js'
import {clamp,mix} from './stages.js'
import {smooth} from './surface.js'
import {coastTorque,holdGrip,motorTorque,stageHybrid,stepHybrid} from './hybrid.js'
import {batteryCoast,batteryTorque,onBattery,stepParallel} from './parallelHybrid.js'

const rpmPerRad=30/Math.PI

export function engineTorque(rpm,t){
  for(let i=1;i<t.length;i++) if(t[i][0]>=rpm) {
    const [x,y]=t[i-1]
    return mix(y,t[i][1],(rpm-x)/(t[i][0]-x))
  }
  return t.at(-1)[1]
}

// Exhaust brake ("freno de ahogo"): a butterfly in the exhaust pipe that shuts
// while its switch is on, the pedal is up and the clutch is engaged, and cuts
// the fuel. The pistons then push against their own gases. Returns whether the
// driver is asking for it, also through a change of gear.
export function exhaustValve(v,input,dt){
  const asked=!!(v.choke&&v.spec.exhaustBrake&&v.gear>0&&input.gas<.05&&!v.condition?.failure)
  const shut=asked&&!v.clutch&&v.rpm>v.spec.idle+(v.shut>.1?150:350)
  v.shut+=((shut?1:0)-v.shut)*(1-Math.exp(-dt*(shut?9:22)))
  if(!shut&&v.shut<.001)v.shut=0
  return asked
}
// The back pressure builds with the revs, and is all there at the rated speed.
export const chokeTorque=(rpm,{torque,rated})=>torque*Math.min(1.08,.22+.78*rpm/rated)

// The starter holds the car with the clutch open until GO. The driver
// can bring the revs up in advance, under a modest launch throttle.
export function stageMotor(v,gas,dt){
  if(v.condition?.failure){v.rpm=v.gas=0;return}
  v.gas=mix(v.gas,gas,1-Math.exp(-11*dt))
  if(v.spec.hybrid)return stageHybrid(v,dt)
  if(v.spec.electricStart){v.rpm=0;return}
  const target=v.spec.idle+v.gas*(v.spec.launchRise??2060)
  const delta=(target-v.rpm)*(1-Math.exp(-(target>v.rpm?6.2:3.1)*dt))
  v.rpm+=clamp(delta,-3900*dt,5600*dt)
}

// The Papuc normally powers its live rear axle. Model the driver using
// the front coupling for low speed, low grip sections. Only engage with
// the axle speeds matched, release at 40 km/h or on the handbrake. Two
// thresholds keep the dog clutch from hunting near the speed limit.
//
// With `onTheMove`, as in the Leone, the coupling goes in and out at any speed.
// It stays in for as long as the ground is wet or loose, and a while longer,
// so that dry patches do not make it hunt. On dry tarmac it is always out.
export function selectDrive(v,hand,dt=0){
  const c=v.spec
  if(c.driven!=='4x4')return c.driven
  const d=v.drive,t=v.tyres,speed=Math.hypot(v.u,v.v)
  // A hydraulic handbrake opens the competition rear take-off. Keep
  // driving the front axle so the driver can pull out of a hairpin.
  if(c.centreDiff){
    d.coupled=!hand
    return hand?'front':'4x4'
  }
  const lowGrip=groundAt(v.track,v.s).loose>.4||t.some(w=>w.loose>.4||w.wet>.15||w.water>.15)
  if(c.onTheMove)d.dry=lowGrip?0:(d.dry||0)+dt
  if(hand||(c.onTheMove?d.dry>1.5:speed>=40/3.6))d.coupled=false
  else if(!d.coupled&&(c.onTheMove||speed<34/3.6)){
    const mismatch=Math.abs(t[0].speed+t[2].speed-t[1].speed-t[3].speed)*.5
    d.coupled=lowGrip&&mismatch<.85
  }
  return d.coupled?'4x4':c.mainAxle||'rear'
}

// The final drive sees the mean tread speed of each powered axle.
export function prepareDrive(v,wheelMass,dt,drive=selectDrive(v,v.handbrake,dt)){
  const c=v.spec
  const all=drive==='4x4',i=drive==='rear'?1:0
  const left=v.tyres[i],right=v.tyres[i+2]
  const ratio=c.finalDrive*(v.gear<0?-c.reverse:c.ratios[v.gear-1])/c.wheelRadius
  const speed=all?(left.speed+right.speed+v.tyres[1].speed+v.tyres[3].speed)*.25:
    (left.speed+right.speed)*.5
  const d=v.drive
  if(c.hybrid){
    // No clutch: the motor is always in gear, and turns either way.
    const h=d.hybrid,rpm=h.motor,out=v.condition?.failure?0:1
    // The pedal gives more at the start, as they are set at the factory.
    const throttle=out*v.gas**.75*(v.condition?.power??1)*holdGrip(rpm/(ratio*rpmPerRad)-v.u)*smooth(c.hybrid.top+300,c.hybrid.top-300,rpm)
    connect(d,c,throttle*motorTorque(c.hybrid,rpm)-out*(1-throttle)*coastTorque(rpm),out*c.hybrid.torque*4,rpm,ratio,ratio/((all?4:2)*wheelMass),c.efficiency,1,all,wheelMass,dt)
    d.plates=out?c.differential:null
    return
  }
  const roadRpm=speed*ratio*rpmPerRad
  const engagement=1-smooth(0,.162,v.clutch)
  if(onBattery(v)&&!v.condition?.failure){
    // The motor is always in gear, and needs no clutch to set off.
    const power=v.gas*(.03+.97*engagement)*(v.condition?.power??1),rpm=d.shaft
    const torque=power*batteryTorque(c.electricStart,rpm)*smooth(c.redline+300,c.redline,rpm)-(1-power)*batteryCoast(rpm)
    connect(d,c,torque,c.clutchCapacity*engagement,rpm,ratio,ratio/((all?4:2)*wheelMass),c.gearEfficiency?.[v.gear-1]??c.efficiency,1,all,wheelMass,dt)
    d.plates=c.differential
    return
  }
  const rpm=v.rpm
  const throttle=v.gas*(.03+.97*engagement)
  // Start with a slipping clutch. The throttle pedal sets launch revs,
  // then the clutch takes the full load once the road catches up.
  const launch=clamp((rpm-c.idle)/(175+1370*v.gas),0,1.36)
  const catchUp=smooth(c.idle-100,c.idle+980,roadRpm)
  const damage=v.condition
  // The rated load must clear the peak torque by about a third. Below it the
  // plate slips under power and the revs never come down after a shift.
  const capacity=mix(104*launch,145,catchUp)*engagement*((c.clutchCapacity??145)/145)*
    (1-.55*(damage?.gearbox||0))
  const plate=damage?.failure?0:capacity*smooth(c.idle-154,c.idle,rpm)
  if(rpm>c.redline)v.limiting=true
  if(rpm<c.redline-174)v.limiting=false
  const drag=(6+rpm*.0024)*smooth(c.idle,c.idle+550,rpm)
  const power=v.limiting?0:throttle*(v.condition?.power??1)
  const torque=power*engineTorque(rpm,c.torque)-(1-power)*drag-
    (v.shut?v.shut*(1-power)*chokeTorque(rpm,c.exhaustBrake)*smooth(c.idle,c.idle+350,rpm):0)
  // Correcting one rad/s of difference requires this angular impulse.
  // Transmission losses act on the output when driving, input on overrun.
  const k=ratio/((all?4:2)*wheelMass)
  const eff=c.gearEfficiency?.[v.gear-1]??c.efficiency
  // A torque converter gives more torque than it takes, up to its stall ratio,
  // and the gain fades as the turbine catches up with the engine.
  const boost=c.converter&&v.gear>0?1+(c.converter-1)*clamp(1-roadRpm/(.88*Math.max(rpm,c.idle)),0,1):1
  connect(d,c,torque,plate,rpm,ratio,k,eff,boost,all,wheelMass,dt)
  d.plates=damage?.failure?null:c.differential
}
function connect(d,c,torque,plate,rpm,ratio,k,eff,boost,all,wheelMass,dt){
  const flywheel=c.flywheelInertia??.105
  d.kilowatts=torque*rpm/(rpmPerRad*1000)
  d.omega=rpm/rpmPerRad
  d.invI=1/flywheel
  d.ratio=ratio
  d.forward=k*eff*boost;d.reverse=k/eff
  d.feed=torque*dt/flywheel
  d.limit=plate*dt
  d.massForward=1/(d.invI+ratio*d.forward)
  d.massReverse=1/(d.invI+ratio*d.reverse)
  d.sum=0
  d.centre=all?c.centreDiff:null
  d.rearPlates=all?c.rearDiff:null
  d.step=dt/(wheelMass*c.wheelRadius)
}

// A clutch pack exchanges equal impulses. Its preload is in N m at
// the differential. Torque-dependent locking differs on and off power.
// Stop at equal speed rather than expending energy to reverse the slip.
function plateLimit(p,step,delta,drive){
  return p.preload*step+.5*Math.abs(delta)*(drive?p.drive:p.coast)
}
function balance(left,right,limit){
  const transfer=clamp(.5*(left.speed-right.speed),-limit,limit)
  left.speed-=transfer
  right.speed+=transfer
}

export function linkDrive(d,left,right,rearLeft,rearRight){
  // With the dog clutch engaged, tie the mean speeds of the two axles.
  // This constraint survives an open main clutch or a stopped engine.
  // Equal and opposite impulses conserve momentum and dissipate wind-up
  // through the tyre patches. Left/right speed differences remain free.
  if(rearLeft&&!d.centre){
    const equalize=((left.speed+right.speed)-(rearLeft.speed+rearRight.speed))*.25
    left.speed-=equalize;right.speed-=equalize
    rearLeft.speed+=equalize;rearRight.speed+=equalize
  }
  d.omega+=d.feed
  const shaft=d.centre&&rearLeft?(left.speed+right.speed+rearLeft.speed+rearRight.speed)*.25:
    (left.speed+right.speed)*.5
  const diff=d.omega-shaft*d.ratio
  const j=diff>=0?Math.min(d.limit,diff*d.massForward):Math.max(-d.limit,diff*d.massReverse)
  d.omega-=j*d.invI
  const delta=j*(j>=0?d.forward:d.reverse)
  left.speed+=delta;right.speed+=delta
  if(rearLeft){rearLeft.speed+=delta;rearRight.speed+=delta}
  if(d.centre&&rearLeft){
    // Both axle means are free to turn at different rates. Divide the
    // centre preload between two wheels and use total axle drive torque.
    const limit=plateLimit(d.centre,d.step*.5,2*delta,j>=0)
    const transfer=clamp((left.speed+right.speed-rearLeft.speed-rearRight.speed)*.25,-limit,limit)
    left.speed-=transfer;right.speed-=transfer
    rearLeft.speed+=transfer;rearRight.speed+=transfer
    if(d.rearPlates)balance(rearLeft,rearRight,plateLimit(d.rearPlates,d.step,delta+transfer,j>=0))
    if(d.plates)balance(left,right,plateLimit(d.plates,d.step,delta-transfer,j>=0))
  }else if(d.plates)balance(left,right,plateLimit(d.plates,d.step,delta,j>=0))
  d.sum+=j
}

export function readDrive(v,dt){
  const c=v.spec,d=v.drive
  // Idle governor and safety cut. Mechanical over-speed on a downshift is
  // checked separately, before the gear can be selected.
  if(v.condition?.failure){
    v.shaftForce=d.sum=d.limit=d.kilowatts=0
    v.rpm=Math.max(0,v.rpm-dt*(1800+v.rpm*4))
    return
  }
  if(c.hybrid){
    d.hybrid.motor=clamp(d.omega*rpmPerRad,-1500,c.hybrid.top+510)
    stepHybrid(v,d.kilowatts,dt)
    // Fuel follows the engine, not the wheels.
    d.kilowatts=d.hybrid.engine
    v.shaftForce=d.sum*d.ratio/dt
    return
  }
  if(onBattery(v)){
    d.shaft=clamp(d.omega*rpmPerRad,-900,c.redline+510)
    // The diesel burns nothing yet.
    d.kilowatts=0
  }else v.rpm=clamp(d.omega*rpmPerRad,c.idle,c.redline+510)
  if(c.electricStart)stepParallel(v,dt)
  v.shaftForce=d.sum*d.ratio/dt
}
