import {own} from './variant.js'
import {tracks as songs} from './circunvalar/tracks.js'
// The countdown and the full Controls page share the same bindings.
// Each action lists its primary keyboard key(s), then the standard pad.
const tracks=own?songs:[]
const keys={
  gas:['W','RT'],brake:['S','LT'],steer:[['A','D'],'Left stick'],
  hand:['Space','A'],shift:[['Q','E'],['LB','RB']],camera:['C','X'],
  choke:['J','D-pad ↓'],recover:['Backspace','Y'],restart:['R','View'],pause:['Esc','Menu']
}
const arrows={gas:'↑',brake:'↓',steer:['←','→']}
export const controlRows=[
  ['Accelerate',keys.gas[0]+' / '+arrows.gas,keys.gas[1]],
  ['Brake · Hold for reverse in auto',keys.brake[0]+' / '+arrows.brake,keys.brake[1]],
  ['Steer',keys.steer[0].join(' ')+' / '+arrows.steer.join(' '),keys.steer[1]],
  ['Handbrake',...keys.hand],
  ['Shift down or up · Manual',...keys.shift.map(pair=>pair.join(' / '))],
  ['Switch view',keys.camera[0]+' · 1–4',keys.camera[1]],
  ['Look back · Hold','X','Right stick down'],
  ['Wipers · Auto, fast, off','V','Left stick press'],['Rally lights','L','Right stick press'],
  ...(own?[['Exhaust brake · Diesel trucks and bus','J','D-pad down']]:[]),
  ['Recover to road · +5 s',...keys.recover],['Restart stage',...keys.restart],
  ['Pause',...keys.pause],['Sound / Fullscreen','M / F','—'],
  ...(tracks.length?[['Next song','N','—']]:[])
]

const navigation=[['camera','Camera'],['restart','Restart stage'],['recover','Recover <b>+5 s</b>'],['pause','Pause']]
const roaming=[['camera','Camera'],['recover','Repair and return to the road'],['pause','Pause']]
// On a circuit a trip off the road costs its own time.
const racing=[['camera','Camera'],['restart','Restart race'],['recover','Return to the road'],['pause','Pause']]
const driving=[['gas','Accelerate'],['brake','Brake'],['steer','Steer'],['hand','Handbrake']]
const manual=[...driving,['shift','Shift']]

export function guideMarkup(device,gears,roam=false,choke=false){
  const gamepad=device==='pad'
  function hint([action,label]){
    const [keyboard,pad]=keys[action]
    const binding=gamepad?pad:device==='arrows'?(arrows[action]??keyboard):keyboard
    const buttons=Array.isArray(binding)?binding:[binding]
    const caps=buttons.map(key=>`<kbd${gamepad&&key.length===1?' class="padFace"':''}>${key}</kbd>`).join('')
    return `<span>${caps}<span>${label}</span></span>`
  }
  return `<div>${(roam==='cup'?racing:roam?roaming:navigation).map(hint).join('')}</div>
    <div>${[...(gears==='manual'?manual:driving),...(choke?[['choke','Exhaust brake']]:[])].map(hint).join('')}</div>`
}

// The car can sit at the line while the player reads. Once moving, use
// simulation time and distance, so pause, replay and penalty time don't
// consume the hints. Only an actual stage restart can bring them back.
export class StageGuide {
  constructor(element){
    this.element=element
    this.visible=false
  }
  start(controls,settings,roam=false,choke=false){
    if(this.roam!==roam||this.choke!==choke)this.device=null
    this.roam=roam
    this.choke=choke
    this.visible=true
    this.showBindings(controls,settings)
    this.element.setAttribute('aria-hidden','false')
  }
  showBindings(controls,settings){
    const {device}=controls,{transmission}=settings
    if(this.device===device&&this.transmission===transmission)return
    this.device=device
    this.transmission=transmission
    this.element.innerHTML=guideMarkup(device,transmission,this.roam,this.choke)
  }
  update(vehicle,controls,settings){
    if(!this.visible)return
    if(vehicle.odometer>=20||(vehicle.odometer>=4&&vehicle.elapsed>=3)||vehicle.excursion||vehicle.retired){
      this.visible=false
      this.element.setAttribute('aria-hidden','true')
    }else this.showBindings(controls,settings)
  }
}
