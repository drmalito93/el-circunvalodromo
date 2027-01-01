import {assetBytes} from './assetBytes.js'

// Songs for the menus and for the road. Each mood plays its own list in a
// shuffled order. The sound reaches the speakers through the game's master
// volume, so muting works, but replay clips stay free of music.
const levels={menu:1,race:.8}
// Joined here because the offline builder reads 'audio/' as a file path.
const type=['audio','mpeg'].join('/')
const fade=.35,outro=4.4

export function shuffle(list,last,random=Math.random){
  const order=[...list]
  for(let i=order.length-1;i>0;i--){
    const j=Math.floor(random()*(i+1));
    [order[i],order[j]]=[order[j],order[i]]
  }
  // The same song never plays twice in a row across two rounds.
  if(order.length>1&&order[0]===last)order.push(order.shift())
  return order
}

// The first releases set the master volume to .7 and the songs to .6, and saved
// both with any other setting. Those exact values follow the new defaults;
// a level that the driver picked stays.
export const mix={volume:1,musicVolume:.8,mix:2}
export function withMix(saved){
  const kept={...saved}
  if(kept.mix!==mix.mix){
    if(kept.volume===.7)delete kept.volume
    if(kept.musicVolume===.6)delete kept.musicVolume
    delete kept.mix
  }
  return {...mix,...kept}
}

// With the headset on, its browser may call the page hidden.
const covered=()=>document.hidden&&!document.body.classList.contains('headset')
export class Music{
  constructor(sound,tracks,onTrack=()=>{}){
    Object.assign(this,{sound,tracks,onTrack,mood:null,duck:1,volume:mix.musicVolume,queue:{},turn:0,loading:0})
    this.files=new Map()
  }
  songs(mood){return this.tracks.filter(track=>track.mood===mood)}

  // Fetch the next song early, so it starts with the countdown.
  prepare(mood){
    if(!this.volume||this.sound.muted||!this.songs(mood).length)return
    const queue=this.queue[mood]
    if(!queue?.length)this.queue[mood]=shuffle(this.songs(mood),this.last)
    return this.load(this.queue[mood][0]).catch(()=>{})
  }
  load(track){
    let file=this.files.get(track)
    if(!file){
      file=assetBytes(track.file,'Song unavailable').then(data=>URL.createObjectURL(new Blob([data],{type})))
      this.files.set(track,file)
      file.catch(()=>this.files.delete(track))
      // Keep the current song, the last one and the next of each mood.
      for(const [old,url] of this.files){
        if(this.files.size<=4)break
        if(old===this.track||old===track)continue
        this.files.delete(old)
        url.then(address=>URL.revokeObjectURL(address)).catch(()=>{})
      }
    }
    return file
  }

  // Null is silence. Duck lowers the same song behind a pause menu.
  play(mood,duck=1){
    this.duck=duck
    if(mood!==this.mood){
      this.mood=mood
      this.next()
    }else this.level()
  }
  async next(){
    const {ctx}=this.sound,{mood}=this,turn=this.loading=++this.turn
    try{await this.change(ctx,mood,turn)}finally{if(turn===this.turn)this.loading=0}
  }
  async change(ctx,mood,turn){
    if(!ctx||!this.tracks.length)return
    this.connect()
    if(this.track&&!this.player.paused){
      this.gain.gain.setTargetAtTime(0,ctx.currentTime,fade/3)
      await new Promise(resolve=>setTimeout(resolve,fade*1000))
      if(turn!==this.turn)return
      this.player.pause()
    }
    this.track=null
    if(!mood||!this.songs(mood).length||!this.volume||this.sound.muted)return
    if(!this.queue[mood]?.length)this.queue[mood]=shuffle(this.songs(mood),this.last)
    const track=this.queue[mood].shift()
    try{
      const url=await this.load(track)
      if(turn!==this.turn)return
      this.player.src=url
      this.track=this.last=track
      this.failures=0
      this.ending=false
      this.gain.gain.cancelScheduledValues(ctx.currentTime)
      this.gain.gain.value=this.target
      if(!covered())await this.player.play()
      if(turn===this.turn)this.onTrack(track)
    }catch(error){
      if(turn!==this.turn)return
      this.track=null
      console.warn('Song unavailable',error)
      if((this.failures=(this.failures||0)+1)<this.songs(mood).length)this.next()
    }
  }
  connect(){
    if(this.player)return
    const {ctx,master}=this.sound
    this.player=new Audio()
    this.gain=ctx.createGain()
    this.gain.gain.value=0
    ctx.createMediaElementSource(this.player).connect(this.gain).connect(master)
    this.player.addEventListener('ended',()=>this.next())
    this.player.addEventListener('timeupdate',()=>{
      if(this.track&&!this.track.artist&&!this.ending&&this.player.duration-this.player.currentTime<outro){
        this.ending=true
        this.gain.gain.setTargetAtTime(0,ctx.currentTime,outro/4)
      }
    })
    document.addEventListener('visibilitychange',()=>this.level())
  }
  get target(){return this.volume*this.duck*(levels[this.mood]??1)*(this.track?.gain??1)}
  // Called after the volume, the mute button or the first key press.
  set(volume){
    this.volume=volume
    this.level()
  }
  level(){
    const {ctx,muted}=this.sound
    if(!ctx||!this.mood)return
    const on=this.volume>0&&!muted&&this.sound.level>0
    if(!this.track){
      if(on&&!this.loading)this.next()
      return
    }
    if(!this.ending)this.gain.gain.setTargetAtTime(this.target,ctx.currentTime,.12)
    if(!on||covered())this.player.pause()
    else if(this.player.paused)this.player.play().catch(()=>{})
  }
}
