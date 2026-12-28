import {assetBytes} from './assetBytes.js'
import {waterSound} from './world/cindrel.js'
import {cascadeSound} from './world/torrent.js'
import {gateClips} from './loadBaySound.js'
import {powertrain} from './engineSound.js'
import {tyreVoices} from './surfaceSound.js'
import {cues} from './soundBank.js'
export {cues}

export async function fetchRecordings(){
  return assetBytes('/audio/garage.wav','Sound recordings unavailable')
}

export function instruments(ctx,data){
  const header=new DataView(data)
  const [offset,length]=Object.values(cues).at(-1)
  if(data.byteLength!==44+2*(offset+length)||header.getUint32(0)!==0x52494646||
     header.getUint32(8)!==0x57415645||header.getUint32(36)!==0x64617461||
     header.getUint16(20,true)!==1||header.getUint16(22,true)!==1||
     header.getUint32(24,true)!==24000||header.getUint16(34,true)!==16||
     header.getUint32(40,true)!==data.byteLength-44)
    throw Error('Expected the 1300Rally 24 kHz mono PCM bank')
  const sounds={}
  for(const [name,[start,n]] of Object.entries(cues)){
    const clip=ctx.createBuffer(1,n,24000)
    const a=clip.getChannelData(0)
    for(let i=0;i<n;i++)a[i]=header.getInt16(44+2*(start+i),true)/32768
    sounds[name]=clip
  }
  return sounds
}

export function loadVoices(sound,raw){
  const clips=instruments(sound.ctx,raw)
  const start=sound.ctx.currentTime+.019
  const motor=powertrain(sound,clips,start)
  const surface=tyreVoices(sound,clips,start)
  const route=pan=>{
    if(!sound.ctx.createStereoPanner)return sound.weatherBus
    const f=sound.ctx.createStereoPanner()
    f.pan.value=pan;f.connect(sound.weatherBus)
    return f
  }
  // The roof pair starts on one audio sample. Weather bypasses the vehicle
  // compressor, engine modulation, wheel speed and camera Doppler.
  const rain=[sound.loop(clips.rain,route(-1),start),sound.loop(clips.rainR,route(1),start)]
  const outer=[sound.loop(clips.rainOuter,route(-.8)),sound.loop(clips.rainOuter,route(.8),0,3.825)]
  const wind=sound.loop(clips.air,sound.weatherBus)
  const stream=[sound.loop(clips.brook,route(-.91)),sound.loop(clips.brook,route(.91),0,3.101)]
  const falls=[sound.loop(clips.cascade,route(-.91)),sound.loop(clips.cascade,route(.91),0,3.892)]
  return {
    clips,engine:motor.engine,gate:gateClips(clips),surface,
    drive(set,v,crank,load,cam,shift,mic,field,profile,open,startFade){
      motor.drive(set,v,crank,load,cam,shift,field,profile,startFade)
      surface.drive(set,v,cam,mic,field)
      const interior=cam===0,hood=cam===1
      const listener=mic?.listener,ear=listener||v
      const speed=mic?0:Math.min(v.speed/125,1)
      const shower=Math.sqrt(v.climate?.rain||0)
      for(let i=0;i<2;i++){
        const cover=1-(ear.cover||0)*(i?.92:.72)
        set(rain[i].gain,cover*shower*(mic?0:interior?.126:hood?.075:.039),.097)
        set(outer[i].gain,cover*shower*(interior?.102:hood?.154:.163),.141)
      }
      set(wind.gain,mic?.023:speed**1.73*(interior?.173+.109*open:hood?.33:.245),.115)
      set(wind.rate,mic?1:.73+.46*speed,.137)
      const {left,right}=waterSound(ear)
      const waterLevel=(interior?.174:hood?.33:.38)*(1-.26*speed)
      set(stream[0].gain,left*waterLevel,.075)
      set(stream[1].gain,right*waterLevel,.075)
      const fall=cascadeSound(ear)
      const wash=(interior?.222:hood?.428:.51)*(1-.14*speed)
      set(falls[0].gain,fall.left*wash,.103)
      set(falls[1].gain,fall.right*wash,.103)
    },
    wipe(v,cam){
      const forward=v.wiper.strokes%2!==0
      const clip=forward?clips.swish:clips.return
      const wet=Math.min(1,v.climate.rain*(1-(v.cover||0))*(1+Math.abs(v.u)*.019))
      const dt=v.wiper.duration*.5
      const strength=cam===0?.081:cam===1?.037:.012
      sound.hit(clip,strength*(1-.38*wet),clip.duration/dt,0,forward?-.14:.13,sound.weatherBus,0)
      if(!forward)sound.hit(clips.park,strength*.57,1,dt-.049,.11,sound.weatherBus,0)
      else if(v.wiper.mode!==1)sound.hit(clips.relay,strength*.23,1,0,-.16,sound.weatherBus,0)
    }
  }
}
