import {clamp} from './stages.js'

// Each side has a leading water entry. A wave thrown by the other side
// can arrive a few ticks later. Use the same history on low frame rates and
// in slow motion. Suppress little secondary hits under a much louder one.
export function splashSounds(s,v,inside,mic){
  const clips=s.voices?.clips,hits=v.excursion?.splashes
  const last=s.lastSplashTime
  s.lastSplashTime=v.elapsed
  if(!hits||!clips||!(v.elapsed>last)||v.elapsed-last>.21)return
  let first
  for(let i=0;i<hits.length;i++){
    const h=hits[i],k=h.strength
    if(h.at<=last||h.at>v.elapsed||k<.235)continue
    let shadow=0
    for(let j=i-1;j>=0;j--){
      const prev=hits[j],gap=h.at-prev.at
      if(gap>.43)break
      const overlap=prev.side===h.side?1:.53
      shadow=Math.max(shadow,prev.strength*(1-gap/.43)*overlap)
    }
    if(k<shadow*.86)continue
    first??=h.at
    const pan=h.side*(mic?.11:inside?.49:.56)
    const delay=h.at-first,level=(inside?.69:1)*(.13+.69*k)/(1+shadow*1.1)
    const plunge=-h.vy>3.7&&k>.81&&shadow<.36
    const clip=plunge?clips.plunge:k>.56?clips.slap:clips.runback
    s.hit(clip,level,1.11-.18*k,delay,pan)
    if(shadow<.39&&k>.72){
      s.hit(clips.bow,.76*level,1.31-.23*k,delay+.043,-.68*pan)
    }
  }
}

// Trigger from accepted contact records, not from frame-rate peaks of the
// camera kick. The next update may follow several physics steps or a seek.
export function contactSounds(s,v,inside,mic){
  const c=v.condition
  if(!c)return
  const clips=s.voices?.clips
  const panScale=mic?.12:inside?.72:.58
  const rack=v.carrier
  if(clips&&rack?.releasedAt!=null&&v.elapsed-rack.releasedAt<.15&&s.lastRack!==rack.releasedAt){
    const pan=rack.side*panScale
    s.hit(clips.bolt,.67,1.14,0,pan)
    s.hit(clips.ring,.34,1.38,.056,pan)
  }
  s.lastRack=rack?.releasedAt
  if(c.serial!==s.lastStrike){
    for(const k of c.events){
      if(k.id<=s.lastStrike||v.elapsed-k.at>.19)continue
      const pan=clamp(k.x*1.24,-1,1)*panScale
      const metal=k.material==='steel',soft=k.material==='earth'||k.material==='bale'
      const brittle=k.material==='wood'||k.material==='post'||k.material==='sign'
      const severity=Math.min(1,k.delta*.106+.25*k.stress+(k.breakaway?Math.min(k.material==='post'?.17:.32,k.closing*.016):0))
      const lag=Math.max(0,k.at-v.elapsed+.018)
      const level=(.088+.95*severity)*(soft?.68:1)
      const body=soft?clips.earth:severity<.46?clips.dent:s.crash
      s.hit(body,level*(brittle?.38:.72),metal?1.18:soft?.91:.89,lag,pan)
      s.hit(s.tyre,level*.48,.86,.036+lag,pan)
      if(metal){
        s.hit(clips.ring,level*(k.breakaway?.69:.52),k.breakaway?.84:1.04,lag,pan)
        s.hit(clips.bolt,level*(k.breakaway?.96:.48),k.breakaway?.86:.72,.034+lag,pan)
      }
      if(brittle||k.breakaway)s.hit(clips.snap,level*1.28,brittle?.66:.83,.011+lag,pan)
      if(brittle&&k.breakaway)s.hit(clips.split,level*.84,.76,.019+lag,pan)
      if(k.depth>.053&&!soft)s.hit(clips.bodyIn,level*.88,.82+severity*.2,lag,pan)
      if(k.glass){
        s.hit(clips.glass,.46+.43*severity,k.z>0?1.34:1.05,.014+lag,pan)
        s.hit(clips.glassTail,level*.58,.97+Math.abs(k.x)*.18,.068+lag,pan)
      }else if(c.screen>s.lastScreen+.06)s.hit(clips.crack,level*.96,.84,.013+lag,pan)
    }
  }
  s.lastStrike=c.serial
  s.lastScreen=c.screen
  // A collapsed carcass slaps the road once per revolution, with the
  // velocity and phase of that wheel. Avoid playing a burst after seeking.
  for(let i=0;i<4;i++){
    const t=v.tyres[i],turn=Math.floor((v.wheelSpin[i]||0)/(2*Math.PI))
    if(!v.excursion&&t.flat>.11&&Math.abs(t.speed)>1.3&&turn!==s.turns[i]&&Math.abs(turn-s.turns[i])===1){
      s.hit(s.tyre,t.flat*clamp(.05+.023*Math.abs(t.speed),.05,.36),.76,.006,(i<2?-1:1)*panScale)
    }
    s.turns[i]=turn
  }
}
