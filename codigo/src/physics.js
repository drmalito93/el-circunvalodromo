import {reachWater} from './immersion.js'
import {fitCarrier,moveCarrier} from './carrier.js'
import {leavingDeck} from './bridge.js'
import {audience,scatter} from './scatter.js'
import {moveDebris} from './debris.js'
import {collide} from './scenery.js'
import {terrainFrame,moveField,tightest} from './offroad.js'
import {leaveRoad,stepExcursion} from './excursion.js'
import {freshCondition,conditionStep} from './damage.js'
import {consumeFuel} from './mass.js'
import {clamp, mix} from './stages.js'
import {RoadFilm} from './roadFilm.js'
import {WiperDrive} from './wipers.js'
import {localWeather} from './climate.js'
import {damageSites,coverAt,roadWetness} from './surface.js'
import {newTyres,followRoad} from './suspension.js'
import {railSections,resolveVerge} from './edges.js'
import {rideState,settleRide} from './runningGear.js'
import {steeringRatio,steerRack,rackLoad,turnHands} from './rack.js'
import {own} from './variant.js'
import {tyreForces} from './tyres.js'
import {aidsOf,throttle,steady} from './arcade.js'
import {stageMotor,exhaustValve} from './driveline.js'
import {freshHybrid} from './hybrid.js'
import {freshParallel} from './parallelHybrid.js'
const tau=Math.PI*2
export const stepSize=1/120
export {steeringRatio}
const damp=(a,b,k,dt)=>mix(a,b,1-Math.exp(-k*dt))
export const neutralInput=()=>({gas:0,brake:0,turn:0,hand:false,shift:0,analog:false})

// How much of the sideways motion the tyres keep to themselves in one step. A
// car that is all but parked follows its front wheels. Up to walking pace it is
// drawn towards that, so a slide dies out instead of stopping dead.
function rolling(a,side,dt){
  if(a<.3&&Math.abs(side)<.25)return 0
  return Math.exp(-dt*7*(1-clamp((Math.hypot(a,side)-.5)/2.5,0,1)))
}

// Four tyre patches, a sprung chassis and planar dynamics in the road frame.
// Progress is actual distance driven projected onto the local centerline.
export class Vehicle {
  constructor(track,spec,climate=localWeather(track),course=null,livery=null){
    this.course=course
    this.carrier=livery?.rack?fitCarrier():null
    this.audience=audience(course?.crowd)
    this.barriers=Object.freeze([])
    this.cleared=new Set()
    this.debris=new Map()
    this.wreckage=Object.freeze([])
    this.track=track
    this.spec={...spec}
    this.litres=spec.loads?.litres??0
    this.climate=climate
    this.rails=railSections(track)
    this.damage=damageSites(track,climate.wetness>0)
    this.wiper=new WiperDrive(climate.rain)
    this.film=new RoadFilm()
    this.condition=freshCondition()
    this.lights=true
    // The switch of the exhaust brake, for the cars that have one.
    this.choke=false
    this.elapsed=0; this.penalty=0; this.splits=[]; this.impact=0
    this.recover(0)
  }
  recover(s){
    this.film.surges=[]
    this.film.splash=0
    Object.assign(this,{s,field:null,excursion:null,offset:0,yaw:0,u:0,v:0,rate:0,steer:0,aim:0,rackRate:0,handAngle:0,handRate:0,ease:1,feedback:0,handLoad:0,gas:0,brake:0,
      drive:{coupled:!!this.spec.centreDiff,...(this.spec.hybrid&&{hybrid:freshHybrid()}),...(this.spec.electricStart&&freshParallel())},shaftForce:0,limiting:false,shut:0,gear:1,rpm:this.condition.failure||this.spec.hybrid||this.spec.electricStart?0:this.spec.idle,roll:0,pitch:0,heave:0,spin:0,revWait:0,
      shiftWait:0,oldGear:1,brakeReach:0,shiftQueue:0,clutch:0,ax:0,ay:0,impact:0,slip:0,gravel:0,shake:0,wheelSlip:0,
      bump:0,bumpSide:0,bumpCount:0,bumpLevel:0,knocks:Array(8),wheelDrop:[0,0,0,0],
      wheelSpin:[0,0,0,0],wheelSteer:[0,0,0,0],waterByWheel:[0,0,0,0],
      ride:rideState(this.spec),tyres:newTyres(this.spec,this.climate,this.tyres),roughness:0,puddle:0,shoulder:0,lockup:0,scrub:0,
      impactCount:0,contactSurface:null,hitSide:0,scrape:0,handbrake:false,
      kickRoll:0,kickPitch:0,rollRate:0,pitchRate:0,odometer:this.odometer||0})
    conditionStep(this,0)
    if(this.track.points){
      const p=this.track.sample(s)
      followRoad(this,p,0)
      settleRide(this,p)
    }
  }
  get speed(){return (this.excursion?.velocity.length()??Math.hypot(this.u,this.v))*3.6}
  get cover(){return coverAt(this.track,this.s)}
  get wetness(){return roadWetness(this.track,this.s,this.offset,this.climate.wetness)}
  get time(){return this.elapsed+this.penalty}
  get finished(){return this.s>=this.track.length&&!this.condition.failure}
  get retired(){return !!this.condition.failure&&(this.excursion?!!this.excursion.stranded:this.condition.still>.92)}
  get view(){
    return {field:this.field,audience:this.audience,wreckage:this.wreckage,debris:this.debris,barriers:this.barriers,excursion:this.excursion,litres:this.litres,condition:this.condition,steer:this.steer,spin:this.spin,brake:this.brake,gear:this.gear,rpm:this.rpm,
      fourWheelDrive:!!this.drive.coupled,hybrid:this.drive.hybrid,
      carrier:this.carrier,roll:this.roll+this.kickRoll,pitch:this.pitch+this.kickPitch,heave:this.heave,speed:this.speed,
      shiftWait:this.shiftWait,oldGear:this.oldGear,brakeReach:this.brakeReach,
      lateral:this.ay,forward:this.ax,turnRate:this.rate,shakeSpeed:this.shake,
      tyres:this.tyres,wheelSpin:this.wheelSpin,wheelSteer:this.wheelSteer,odometer:this.odometer,
      wheelDrop:this.wheelDrop,steeringAngle:own?this.handAngle:this.steer*(this.spec.steeringRatio||steeringRatio),
      throttle:this.gas,time:this.elapsed,penalty:this.penalty,slip:this.slip,lights:this.lights,choke:this.choke,shut:this.shut,handbrake:this.handbrake,
      film:this.film,parkedFor:this.wiper.clock-this.wiper.parkedAt,period:this.wiper.duration,
      rain:this.climate.rain,rainClock:this.wiper.clock,sweep:this.wiper.turns,cover:this.cover}
  }
  stage(gas,dt){
    stageMotor(this,gas,dt)
    this.wiper.step(dt,0)
  }
  change(gear){
    if(gear===this.gear || gear===0 || gear>this.spec.ratios.length || gear< -1)return
    if(gear<0 && this.u>1 || gear>0 && this.u< -1)return
    if(gear>0 && this.wheelRpm(this.u,gear)>this.spec.redline+250)return
    this.oldGear=this.gear; this.gear=gear; this.shiftWait=.45; this.clutch=.23
  }
  wheelRpm(u,gear){
    const c=this.spec
    return Math.abs(u)*c.finalDrive*(gear<0?c.reverse:c.ratios[gear-1])*60/(tau*c.wheelRadius)
  }
  advance(input,settings={},dt=stepSize){
    // A car can be set down at speed in a gear that its box does not have.
    this.gear=Math.min(this.gear,this.spec.ratios.length)
    if(this.finished||this.retired)return
    const c=this.spec, track=this.track, centre=track.sample(this.s)
    const a=Math.abs(this.u)
    this.elapsed+=dt
    const aids=this.aids=aidsOf(settings,input)
    // A lever on an axis pulls in proportion. A key or a button is `true`.
    const hand=+(input.hand||0)
    this.handbrake=hand>.1
    this.brakeReach=clamp(this.brakeReach+(this.handbrake?6.5:-5.2)*dt,0,1)
    this.wiper.step(dt,this.u,this.cover)
    conditionStep(this,dt)
    if(this.carrier)moveCarrier(this,dt)
    moveDebris(this,dt)
    this.impact=Math.max(0,this.impact-2.7*dt)
    if(this.excursion){
      stepExcursion(this,input,dt)
      this.traffic?.advance(this,dt)
      scatter(this,dt)
      consumeFuel(this,dt)
      return
    }
    const p=terrainFrame(this,centre,dt)
    if(this.field&&(leavingDeck(this)||reachWater(this)||this.field.rough>.665||this.field.air>.83||Math.abs(this.ride.roll)>1.03)){
      leaveRoad(this,Math.sign(this.offset)||1)
      stepExcursion(this,input,dt)
      this.traffic?.advance(this,dt)
      scatter(this,dt)
      consumeFuel(this,dt)
      return
    }
    followRoad(this,p,dt)
    if(this.field)this.field.air=this.tyres.some(t=>t.normal>.02)?0:this.field.air+dt
    this.shiftWait=Math.max(0,this.shiftWait-dt);this.clutch=Math.max(0,this.clutch-dt)
    const auto=settings.transmission!=='manual'
    const retarding=exhaustValve(this,input,dt)
    const failed=this.condition.failure
    if(failed)this.shiftQueue=0
    else if(auto){
      this.shiftQueue=0
      if(this.gear>0 && a<.28 && input.brake>.2 && !input.gas){
        this.revWait+=dt
        if(this.revWait>.42)this.change(-1)
      } else {
        this.revWait=0
        if(this.gear===-1 && this.u>-.3 && input.gas>.05)this.change(1)
      }
      if(this.gear>0 && !this.shiftWait){
        const rpm=this.wheelRpm(a,this.gear)
        const spinning=this.wheelSlip>.43&&this.rpm>c.redline-420&&rpm>(c.shift?.spin??(c.shift?c.redline*.657:3710))
        const up=this.gas>.72?(c.shift?.full??5150):(c.shift?.part??4290)
        const down=this.gas>.5?(c.shift?.down??2540):(c.shift?.light??1840)
        if(retarding){
          // The valve holds more the faster the engine turns: keep the gear, and
          // take the next one down as soon as the revs leave room for it.
          const {low,high}=c.exhaustBrake
          if(rpm>c.redline)this.change(this.gear+1)
          else if(rpm<down&&this.gear>1||rpm<low&&this.gear>2&&this.wheelRpm(a,this.gear-1)<high)this.change(this.gear-1)
        }
        else if(spinning||rpm>up)this.change(this.gear+1)
        else if(rpm<down&&this.gear>1)this.change(this.gear-1)
      }
    }else{
      // One early press can follow the active shift. Let the lever finish
      // its stroke and reconnect the clutch before starting the next one.
      if(input.shift)this.shiftQueue=input.shift
      if(this.shiftQueue&&this.shiftWait<=.001){
        const step=this.shiftQueue
        this.shiftQueue=0
        this.change(this.gear===1&&step<0?-1:this.gear===-1&&step>0?1:this.gear+step)
      }
    }
    const rev=this.gear===-1
    this.gas=damp(this.gas,(auto&&rev?input.brake:input.gas)*(aids?throttle(this,aids):1),14,dt)
    const pedal=auto&&rev?input.gas:input.brake
    this.brake=damp(this.brake,pedal,pedal>this.brake?c.pedalRate??22:22,dt)
    if(failed){
      // Driver disengages the dead engine and brakes to a halt. Preserve
      // momentum and steering, including the pull from a torn brake line.
      this.gas=0
      this.brake=Math.max(this.brake,clamp((this.elapsed-this.condition.failedAt-.32)*.76,0,1))
    }
    steerRack(this,input,settings,dt)
    turnHands(this,dt)
    const {acc,lat,yaw}=tyreForces(this,hand,p,dt)
    rackLoad(this,dt)
    const prevU=this.u
    this.u=clamp(this.u+dt*(acc+this.v*this.rate),-11,c.maxVelocity??(own?60:49))
    const stopForce=this.brake*c.mass*c.brake+c.mass*4.4*hand
    if((prevU*this.u<=0||a<.09)&&Math.abs(this.shaftForce)<stopForce+80){
      this.u=0
      if(a<.09)for(const t of this.tyres)t.speed=0
    }
    this.rate+=dt*(yaw/c.inertia-this.rate*(hand===1?.06:.49-.43*hand))
    this.v+=dt*(lat-this.u*this.rate)
    if(aids)steady(this,aids,dt)
    const kinetic=own?rolling(a,this.v,dt):clamp((Math.hypot(a,this.v)-1.5)/3,0,1)
    const slowRate=Math.tan(this.steer)*this.u/c.wheelbase
    const quickest=own?3.8:2.31
    this.rate=clamp(mix(slowRate,this.rate,kinetic),-quickest,quickest)
    this.v=mix(slowRate*c.wheelbase*c.frontShare,this.v,kinetic)
    // u, v belong to the CG, but track position and mesh are at the axle
    // midpoint. Account for the lateral velocity difference while yawing.
    const middle=this.v-(c.frontShare-.5)*c.wheelbase*this.rate
    if(this.field)moveField(this,centre,middle,dt)
    else{
      const ds=(this.u*Math.cos(this.yaw)-middle*Math.sin(this.yaw))/Math.max(tightest(track,.7),1-p.curvature*this.offset)
      const side=this.u*Math.sin(this.yaw)+middle*Math.cos(this.yaw)
      this.offset+=side*dt
      this.yaw+=dt*(this.rate-p.curvature*ds)
      this.yaw=Math.atan2(Math.sin(this.yaw),Math.cos(this.yaw))
      const min=track.entryLimit??-4
      this.s=clamp(this.s+ds*dt,min,track.length)
      if(this.s<=min&&ds<0)this.u=0
    }
    resolveVerge(this,dt)
    collide(this)
    this.traffic?.advance(this,dt)
    scatter(this,dt)
    if(this.condition.failure&&this.condition.still>.38){
      this.u=this.v=this.rate=0
      for(const t of this.tyres)t.speed=0
    }
    this.ax=damp(this.ax,acc,10,dt);this.ay=damp(this.ay,lat,9,dt)
    this.ride.ax=acc;this.ride.ay=lat
    consumeFuel(this,dt)
    this.film.advance(this,dt)
    this.spin+=this.u*dt/c.wheelRadius
    this.odometer+=this.speed*dt/3.6
    if(this.s>=track.splits[this.splits.length])this.splits.push(this.time)
  }
}
