import {models} from './traffic.js'

// The rush of air beside a passed car, and the horn of whoever got a fright.
let air
function noise(ctx){
  if(air?.sampleRate===ctx.sampleRate)return air
  air=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate)
  const data=air.getChannelData(0)
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
  return air
}
export function passing(sound,settings,{gap,speed,oncoming,model}){
  const {ctx,master}=sound
  if(!ctx||!master||sound.muted||gap>2.4||speed<35)return
  const t=ctx.currentTime,near=1-gap/2.4,volume=settings.roadVolume??1
  const source=ctx.createBufferSource(),band=ctx.createBiquadFilter(),level=ctx.createGain(),long=oncoming?.22:.42
  source.buffer=noise(ctx)
  band.type='bandpass';band.Q.value=.7
  band.frequency.setValueAtTime(420,t)
  band.frequency.linearRampToValueAtTime(1300,t+long*.35)
  band.frequency.exponentialRampToValueAtTime(260,t+long)
  level.gain.setValueAtTime(.0001,t)
  level.gain.linearRampToValueAtTime(volume*Math.min(.3,.0024*speed*(.3+near)),t+long*.35)
  level.gain.exponentialRampToValueAtTime(.0008,t+long)
  source.connect(band).connect(level).connect(master)
  source.start(t);source.stop(t+long+.05)
  if(gap<.6&&(oncoming||Math.random()<.6))horn(sound,volume,models[model].mass>2000,oncoming?.7:.4)
}
export function horn({ctx,master},volume,deep,length){
  const level=ctx.createGain(),soft=ctx.createBiquadFilter(),t=ctx.currentTime+.12
  soft.type='lowpass';soft.frequency.value=1900
  level.gain.setValueAtTime(.0001,t)
  level.gain.linearRampToValueAtTime(.05*volume,t+.03)
  level.gain.setValueAtTime(.05*volume,t+length)
  level.gain.linearRampToValueAtTime(.0001,t+length+.07)
  soft.connect(level).connect(master)
  for(const hz of deep?[233,294]:[415,523]){
    const o=ctx.createOscillator()
    o.type='sawtooth';o.frequency.value=hz
    o.connect(soft);o.start(t);o.stop(t+length+.1)
  }
}
// The two clicks of a speed camera.
export function shutter({ctx,master,muted},settings){
  if(!ctx||!master||muted)return
  for(const [after,hz,loud] of [[0,2600,.5],[.075,1700,.38]]){
    const t=ctx.currentTime+after,source=ctx.createBufferSource(),band=ctx.createBiquadFilter(),level=ctx.createGain()
    source.buffer=noise(ctx)
    band.type='bandpass';band.Q.value=1.1;band.frequency.value=hz
    level.gain.setValueAtTime(loud*(settings.roadVolume??1),t)
    level.gain.exponentialRampToValueAtTime(.0008,t+.055)
    source.connect(band).connect(level).connect(master)
    source.start(t);source.stop(t+.07)
  }
}
