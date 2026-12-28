// The line between two cars. Notes travel through the site's room until the
// browsers manage a direct WebRTC connection, and go back there if it drops.
// Notes arrive once and in order. Poses may get lost.
const stun=[{urls:'stun:stun.cloudflare.com:3478'}]
const gathering=2500,quiet=4000,lost=20000
const newRun=()=>Math.random().toString(36).slice(2,10)

export class RoomLink{
  constructor({board,room,direct=globalThis.RTCPeerConnection,clock=()=>performance.now(),every=1500}){
    Object.assign(this,{board,room,direct,clock,every})
    this.id=room.id;this.side=room.side
    this.run=newRun()
    this.sent=0;this.pending=[];this.received=0;this.peerRun=null
    this.onNote=this.onPose=this.onRoom=this.onState=()=>{}
    this.offset=null;this.best=Infinity
    this.heard=null;this.posted=''
    this.closed=false
    this.timer=null
    this.failures=this.tries=this.dialled=0
  }
  start(){this.exchange()}
  // Both drivers read the server's clock. The quickest answer is the one
  // that tells it best.
  sync(sent,now,server){
    const trip=now-sent
    // An old sample loses its lead slowly, as the clocks of two computers drift.
    if(trip>this.best+2)return
    this.best=trip
    this.offset=server+trip/2-now
  }
  get now(){return this.clock()+(this.offset??0)}
  get linked(){return this.wire?.readyState==='open'&&this.clock()-this.heardWire<quiet}
  get gone(){return this.heard!==null&&this.clock()-this.heard>lost}

  send(note){
    const entry={n:++this.sent,...note}
    this.pending.push(entry)
    if(this.wire?.readyState==='open')this.wire.send(this.packet())
    else this.hurry()
  }
  pose(pose){
    if(this.linked){if(this.fast.readyState==='open'&&this.fast.bufferedAmount<4000)this.fast.send(JSON.stringify(pose))}
    else this.latest=pose
  }
  packet(){
    return JSON.stringify({run:this.run,ack:this.received,of:this.peerRun,notes:this.pending,...(this.latest&&!this.linked?{pose:this.latest}:{})})
  }
  take(text){
    let packet
    try{packet=JSON.parse(text)}catch{return}
    if(!packet?.run||!Array.isArray(packet.notes))return
    if(packet.run!==this.peerRun){
      // A page that went away may still have a note on its way.
      if(this.oldRuns?.has(packet.run))return
      const again=this.peerRun!==null;
      (this.oldRuns??=new Set()).add(this.peerRun)
      this.peerRun=packet.run
      this.received=0
      this.hang()
      // A page that loaded again counts our notes from one.
      if(again){this.pending=[];this.sent=0}
      this.onState(again?'restarted':'met')
      this.tries=0
      if(this.side==='host')this.call()
    }
    if(packet.of===this.run)this.pending=this.pending.filter(note=>note.n>packet.ack)
    // Notes meant for this page before it was loaded again are out of date.
    if(packet.of===this.run||packet.of===null)for(const note of packet.notes){
      if(note.n!==this.received+1)continue
      this.received=note.n
      if(note.kind==='rtc')this.signal(note.sdp).catch(()=>this.hang())
      else this.onNote(note)
    }
    if(packet.pose)this.onPose(packet.pose)
  }

  hurry(){
    if(this.busy||this.closed)return
    clearTimeout(this.timer)
    this.timer=setTimeout(()=>this.exchange(),40)
  }
  async exchange(){
    if(this.busy||this.closed)return
    this.busy=true
    clearTimeout(this.timer)
    // Once linked, one empty note wipes the addresses from the room.
    const note=this.linked?'':this.packet(),sent=this.clock()
    try{
      const room=await this.board.call('rooms/box',{id:this.id,token:this.board.pilot.token,...(note!==this.posted?{note}:{})})
      if(this.closed)return
      const now=this.clock()
      this.posted=note;this.failures=0
      this.sync(sent,now,room.now)
      if(room.age!==null)this.heard=Math.max(this.heard??-Infinity,now-room.age)
      this.room=room
      this.onRoom(room)
      if(room.note)this.take(room.note)
      if(this.side==='host'&&this.peerRun&&!this.linked&&!this.gone&&this.tries<5&&now-this.dialled>12000)this.call()
    }catch(error){
      if(['gone','seat'].includes(error.code)){this.close();this.onState('expired');return}
      if(++this.failures===4)this.onState('offline')
    }finally{this.busy=false}
    if(!this.closed)this.timer=setTimeout(()=>this.exchange(),this.wait())
  }
  // Nobody there yet: ask less often the longer the wait.
  wait(){
    if(this.linked)return this.posted===''?15000:200
    if(this.heard===null){
      this.waiting=(this.waiting||0)+1
      return this.waiting<80?2000:5000
    }
    return this.every
  }

  peer(){
    const peer=this.pc=new this.direct({iceServers:stun})
    const wire=peer.createDataChannel('notes',{negotiated:true,id:1})
    const fast=peer.createDataChannel('poses',{negotiated:true,id:2,ordered:false,maxRetransmits:0})
    wire.onopen=()=>{
      if(this.wire!==wire)return
      this.heardWire=this.heard=this.clock()
      wire.send(this.packet())
      this.beat=setInterval(()=>{if(wire.readyState==='open')wire.send(this.packet())},1000)
      this.onState('linked')
      this.hurry()
    }
    const alive=()=>{this.heardWire=this.heard=this.clock()}
    wire.onmessage=e=>{
      if(this.wire!==wire)return
      alive()
      const before=this.received
      this.take(e.data)
      if(this.received>before&&wire.readyState==='open')wire.send(this.packet())
    }
    fast.onmessage=e=>{
      if(this.wire!==wire)return
      alive()
      try{this.onPose(JSON.parse(e.data))}catch{}
    }
    wire.onclose=()=>{if(this.wire===wire){clearInterval(this.beat);this.hurry()}}
    this.wire=wire;this.fast=fast
    return peer
  }
  hang(){
    clearInterval(this.beat)
    const {pc}=this
    this.pc=this.wire=this.fast=null
    try{pc?.close()}catch{}
  }
  gathered(peer){
    if(peer.iceGatheringState==='complete')return
    return new Promise(done=>{
      const timer=setTimeout(done,gathering)
      peer.addEventListener('icegatheringstatechange',()=>{if(peer.iceGatheringState==='complete'){clearTimeout(timer);done()}})
    })
  }
  async call(){
    if(!this.direct)return
    this.tries++
    this.dialled=this.clock()
    this.hang()
    try{
      const peer=this.peer()
      await peer.setLocalDescription(await peer.createOffer())
      await this.gathered(peer)
      if(this.pc===peer)this.send({kind:'rtc',sdp:peer.localDescription.toJSON()})
    }catch{this.hang()}
  }
  async signal(sdp){
    if(!this.direct||!['offer','answer'].includes(sdp?.type))return
    if(sdp.type==='answer'){
      if(this.side==='host')await this.pc?.setRemoteDescription(sdp)
      return
    }
    if(this.side!=='guest')return
    this.hang()
    const peer=this.peer()
    await peer.setRemoteDescription(sdp)
    await peer.setLocalDescription(await peer.createAnswer())
    await this.gathered(peer)
    if(this.pc===peer)this.send({kind:'rtc',sdp:peer.localDescription.toJSON()})
  }
  // Tell the other side, give the last note a moment, then hang up.
  close(note){
    if(this.closed)return
    if(note)this.send(note)
    clearTimeout(this.timer)
    this.closed=true
    if(note&&this.wire?.readyState!=='open')
      this.board.call('rooms/box',{id:this.id,token:this.board.pilot.token,note:this.packet()}).catch(()=>{})
    setTimeout(()=>this.hang(),note?400:0)
  }
}
