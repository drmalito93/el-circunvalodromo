import './wheelPanel.css'
import {WheelSetup,setupSteps,optional,buttonJobs,knownProfile,looksLikeWheel,wheelName} from './wheel.js'
import {canForce,nativeModes} from './forceWheel.js'

const asks={
  turn:['Turn the wheel to the right','A quarter turn is enough.'],
  gas:['Press the accelerator','All the way down, then let go.'],
  brake:['Press the brake','All the way down, then let go.'],
  ...Object.fromEntries(buttonJobs.map(([job,,name])=>[job,[name,'Press the button or paddle that you want to use.']])),
  hand:['Handbrake','Pull the lever all the way and let go, or press a button. It can be a separate USB device.']
}
const notes={
  none:'No wheel was chosen. If yours is not on the list, check its power adapter. On a G29, set the switch to PS3. A G920 or a G923 for Xbox needs Logitech G HUB installed to leave its Xbox mode. On a PXN, hold the mode button for three seconds to change to D-input.',
  playstation:'The G29 is in PlayStation 4 mode. Set its switch to PS3, plug it in again and choose it once more.',
  busy:'Another program is using the wheel. Close it and try again.',
  failed:'The browser could not open the wheel. Unplug it, plug it in and try again.',
  noForce:'This wheel does not offer Force Feedback in its current mode. Set it to its normal PC mode. On a PXN, that is D-input.',
  still:'The wheel did not move. Check that its power adapter is plugged in.',
  mode:'The wheel is changing mode. Wait until it stops moving, then choose it again.'
}
const button=(act,text,main='')=>`<button type="button" data-wheel="${act}"${main?' class="main"':''}>${text}</button>`

export class WheelPanel{
  constructor(root,controls,settings,save){
    Object.assign(this,{root,controls,settings,save})
    this.greeted=new Set()
    const {force}=controls
    controls.wheels=settings.wheels={...settings.wheels}
    settings.wheelSigns={...settings.wheelSigns}
    force.degrees=parseInt(settings.wheelTurn)||900
    force.onChange=()=>{
      const sign=settings.wheelSigns[force.device?.productId]
      force.sign=sign||1
      force.trusted=!!sign
    }
    force.resume()
    // Leave the wheel loose whenever the game can no longer look after it.
    window.addEventListener('pagehide',()=>force.release())
    document.addEventListener('visibilitychange',()=>{if(document.hidden)force.release()})
    root.addEventListener('click',e=>this.act(e.target.closest('[data-wheel]')?.dataset.wheel))
    // Keep keys from reaching the menu underneath.
    window.addEventListener('keydown',e=>{
      if(root.hidden)return
      e.stopImmediatePropagation()
      if(e.code==='Escape')this.close()
    },true)
  }
  open(what){
    this.controls.quiet=true
    this.root.hidden=false
    this.note=''
    if(what==='setup')this.teach()
    else if(what==='hand')this.teachHand()
    else this.go(this.controls.force.ready?this.afterForce():'force')
  }
  close(){
    if(this.state==='testing')return
    this.root.hidden=true
    this.root.innerHTML=''
    this.setup=null
    this.controls.quiet=false
    this.controls.force.stop()
  }
  teach(){
    this.setup=null
    this.go(this.controls.odd.length?'setup':'waiting')
  }
  // Only the handbrake, for a layout that already works.
  teachHand(){
    const {odd}=this.controls,known=this.controls.profileFor(odd)
    if(!known){this.teach();return}
    this.state='setup'
    this.setup=new WheelSetup(odd,known,'hand')
    this.paint()
  }
  // The test reads the wheel's position, so the layout has to be known first.
  afterForce(){
    if(!this.controls.odd.length)return 'waiting'
    return this.controls.profileFor(this.controls.odd)?'test':'setup'
  }
  go(state){
    this.state=state
    if(state==='setup')this.setup=new WheelSetup(this.controls.odd)
    this.paint()
  }
  paint(){
    const {state,setup,controls,note}=this
    let title,text='',keys='',bars=false
    if(state==='waiting'){
      title='Connect your wheel';text='Plug it in and press any of its buttons.';keys=button('close','Cancel')
    }else if(state==='setup'){
      ;[title,text]=asks[setup.step]
      keys=button('close','Cancel')+(optional(setup.step)?button('skip','Skip',1):'')
    }else if(state==='check'){
      title='Ready to drive';text='Turn the wheel and press the pedals. The bars should follow you.';bars=true
      keys=button('again','Repeat')+button('hand','Handbrake')+(canForce()&&!controls.force.trusted?button('force','Turn on Force Feedback'):'')+button('close','Done',1)
    }else if(state==='force'){
      title='Force Feedback'
      if(canForce()){
        text='For Logitech (Driving Force GT, G25, G27, G29, G920 and G923), Moza, PXN, Simucube, VRS, Cammus and Asetek. Connect the power adapter and choose the wheel in the window that your browser opens.'
        keys=button('close','Cancel')+button('ask','Choose wheel',1)
      }else{
        text='This needs Chrome, Edge or Opera on a computer. The wheel and pedals do work in this browser.'
        keys=button('close','Done',1)
      }
    }else if(state==='plain'){
      title='Which wheel is it?';text='It started in a basic mode with little rotation. The game can switch it to its own.'
      keys=Object.entries(nativeModes).map(([kind,[name]])=>button('mode:'+kind,name)).join('')
    }else if(state==='test'||state==='testing'){
      title='Let go of the wheel'
      text='It will turn a little to each side by itself, to learn its direction. Keep your hands and cables clear.'
      keys=state==='test'?button('close','Cancel')+button('test','Test',1):''
    }else if(state==='forceDone'){
      title='Force Feedback is on';text=controls.force.turns?'Change its strength in Settings, Steering wheel & pedals.':
        'Set Wheel rotation in Settings to the same degrees as on your wheel. Start with a low strength and raise it little by little.';bars=true;keys=button('close','Done',1)
    }
    const at=state==='setup'&&!setup.only?`<small>${setup.index+1} / ${setupSteps.length}</small>`:''
    this.root.innerHTML=`<div>${at}<h2 id="wheelTitle">${title}</h2><p>${text}</p>
      ${note?`<p class="wheelNote" role="alert">${notes[note]}</p>`:''}
      ${bars?`<div class="wheelBars">${[['turn','Steering'],['gas','Accelerate'],['brake','Brake'],['hand','Handbrake']]
        .map(([name,label])=>`<span>${label}</span><i data-bar="${name}"><b></b></i>`).join('')}</div>`:''}
      <nav>${keys}</nav></div>`
    this.root.querySelector('.main')?.focus()
  }
  async act(name){
    if(!name)return
    const {force}=this.controls,[what,arg]=name.split(':')
    this.note=''
    if(what==='close')this.close()
    else if(what==='again')this.teach()
    else if(what==='hand')this.teachHand()
    else if(what==='skip'){this.setup.next(this.controls.odd);this.advance()}
    else if(what==='force')this.go(force.ready?this.afterForce():'force')
    else if(what==='ask'){
      const answer=await force.ask()
      if(this.root.hidden)return
      if(answer==='ready')this.go(this.afterForce())
      else if(answer==='plain')this.go('plain')
      else{this.note=answer;this.go('force')}
    }else if(what==='mode'){
      const left=await force.goNative(arg)
      this.note=left?'mode':'failed'
      this.go('force')
    }else if(what==='test'){
      this.go('testing')
      const answer=await force.test(()=>this.controls.wheel?.turn||0)
      if(answer==='ready'){
        this.settings.wheelSigns[force.device.productId]=force.sign
        this.save()
        this.go('forceDone')
      }else{this.note=answer;this.go(force.ready?'test':'force')}
    }
  }
  advance(){
    if(!this.setup.done){this.paint();return}
    const {profile}=this.setup,{controls,settings}=this
    settings.wheels[profile.turn.pad]=profile
    controls.device='wheel'
    this.save()
    this.go(!this.setup.only&&controls.force.ready&&!controls.force.trusted?'test':'check')
  }
  // Once per frame. `tell` shows a passing message.
  draw(tell){
    const {controls,state}=this
    if(this.root.hidden){
      for(const {id} of controls.odd){
        if(this.greeted.has(id)||!looksLikeWheel(id))continue
        this.greeted.add(id)
        tell(this.settings.wheels[id]||knownProfile(id)?'Steering wheel ready · '+wheelName(id):
          'Steering wheel found · Set it up in Settings, Steering wheel & pedals',4200)
      }
      return
    }
    if(state==='waiting'){
      if(controls.odd.length)this.go(controls.force.ready?this.afterForce():'setup')
    }else if(state==='setup'){
      if(!controls.odd.length)this.go('waiting')
      else if(this.setup.watch(controls.odd))this.advance()
    }else for(const bar of this.root.querySelectorAll('[data-bar]')){
      const value=+(controls.wheel?.[bar.dataset.bar]||0),b=bar.firstElementChild
      b.style.transform=bar.dataset.bar==='turn'?`translateX(${value*50}%) scaleX(.04)`:`translateX(${(value-1)*50}%) scaleX(${value})`
    }
  }
}
