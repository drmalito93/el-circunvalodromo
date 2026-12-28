import {clamp,stagePoint} from './stages.js'

// Each stamp is a small section of the side wave leaving a tyre. Keep
// the launch in road space at the solver rate, independent of frame time.
export const surgeLife=.38
function eject(v,t,dt){
  const speed=Math.abs(t.vx)
  if(!(t.wash>.16&&t.normal>.1&&t.freeDepth>1.3&&speed>5.4&&t.station!=null))return
  const side=t.side
  const offset=side*((v.spec.tyreWidth??.155)*.5+.013)
  const p=stagePoint(v.track,t.station,t.across,.019)
  const angle=v.yaw+t.angle,h=p.heading+angle
  const cx=Math.cos(h),cz=Math.sin(h)
  const a=Math.sin(angle),b=Math.cos(angle)
  const pitch=b*p.slope+a*p.bank,cross=b*p.bank-a*p.slope
  const ahead=dt*t.vx*.48+.048*Math.sign(t.vx)
  const head=1-Math.exp(-.157*(t.freeDepth-1.3))
  const pressure=Math.min(1.35,(t.wash-.16)*.88)*Math.sqrt(head)
  // Only free water is available to the following axle. A sliding
  // wheel sends the larger fan to the outside of its path.
  const out=clamp(speed*(.164+.212*head)+.48*side*t.vy,1.12,11)
  return Object.freeze({
    x:p.x+cx*offset+cz*ahead,y:p.y+pitch*ahead+cross*offset,z:p.z+cz*offset-cx*ahead,
    at:v.elapsed-.5*dt,angle:h,side,pitch,cross,out,pressure,run:t.vx,span:dt*speed
  })
}

// The four values refer to the arches in wheel order. Film is a fraction
// of saturated coverage, not a distance counter. Rearward overspray from
// the driven wheels also settles at the backs of the sills.
export class RoadFilm{
  constructor(){
    this.arch=[.094,.12,.094,.12]
    this.rear=.095
    this.water=[0,0,0,0]
    this.surges=[]
    this.splash=0
  }
  advance(v,dt){
    const fan=this.surges
    let first=0
    while(first<fan.length&&v.elapsed-fan[first].at>surgeLife)first++
    if(first)fan.splice(0,first)
    const speed=Math.hypot(v.u,v.v)
    const sheet=clamp(speed/17,0,1)
    const rain=v.climate.rain*(1-v.cover)
    let wake=0
    for(let i=0;i<4;i++){
      const tyre=v.tyres[i],previous=this.arch[i]
      const surge=eject(v,tyre,dt)
      if(surge)fan.push(surge)
      const contact=clamp(tyre.normal*1.27,0,1)
      const water=v.waterByWheel[i]
      const spin=Math.min(31,Math.abs(tyre.speed-(tyre.vx??v.u)))
      const thrown=(speed+.76*spin)*contact*(.42+.58*sheet)
      const mud=tyre.loose*(.84+.53*water+.46*tyre.wet)
      const flux=thrown*(.00108*mud+.000071+.000071*water+.00124*tyre.shoulder)
      const wash=previous*rain*(.00131+.00106*sheet)
      this.arch[i]=clamp(previous+dt*(flux*(1-previous)-wash),0,1)
      const damp=clamp((water+.27*tyre.wet)*sheet*contact,0,1)
      this.water[i]+=dt*(damp-this.water[i])*(damp>this.water[i]?9.6:1.04)
      wake+=flux*(tyre.front?.072:.34)
    }
    this.rear=clamp(this.rear+dt*(wake*(1-this.rear)-rain*this.rear*.0021),0,1)
    // The displaced water crests a little after the contact pressure peaks.
    let crest=0
    for(const q of fan){
      const age=(v.elapsed-q.at)/surgeLife
      crest+=q.pressure*q.span*age*(1-age)**3
    }
    this.splash=crest
  }
}
