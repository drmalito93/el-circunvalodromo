// What each graphics preset draws. The presets in between are the ones the
// game was tuned with. Minimum is for integrated graphics and older laptops,
// and Ultra spends a fast card on resolution, shadows and foliage.
import {pocket as compact,standalone,spare} from './phone.js'
export const presets={
  minimum:{resolution:'minimum',textures:'half',shadows:'off',plants:'minimum',distance:'minimum',reflections:'minimum',effects:'low'},
  low:{resolution:'low',textures:'half',shadows:'off',plants:'low',distance:'low',reflections:'low',effects:'low'},
  medium:{resolution:'medium',textures:'full',shadows:'medium',plants:'medium',distance:'medium',reflections:'medium',effects:'medium'},
  high:{resolution:'high',textures:'full',shadows:'medium',plants:'high',distance:'high',reflections:'high',effects:'high'},
  ultra:{resolution:'ultra',textures:'full',shadows:'high',plants:'ultra',distance:'ultra',reflections:'high',effects:'high'}
}
const four=['minimum','low','medium','high'],five=[...four,'ultra']
export const detailChoices={
  resolution:five,textures:['half','full'],shadows:['off','low','medium','high'],
  plants:five,distance:five,reflections:four,effects:['low','medium','high']
}
// What Auto means on a phone.
const pocket={...presets.minimum,resolution:'low',plants:spare?'minimum':'low',distance:spare?'minimum':'low'}
// The only one inside a headset without a computer: it draws every picture twice.
const visor={...presets.minimum,textures:spare?'quarter':'half'}
const from=(preset,strain)=>compact&&preset==='auto'?pocket:presets[preset==='auto'?strain>2?'low':'high':preset]||presets.high

// Auto starts at High. Each level of strain gives up distant scenery first,
// and the third one takes effect when the next stage loads.
export function detailFor(preset,custom,strain=0){
  if(standalone)return {...visor}
  const detail={...from(preset,strain)}
  if(preset==='custom'){
    for(const [name,choices] of Object.entries(detailChoices))
      if(choices.includes(custom?.[name]))detail[name]=custom[name]
  }
  // No choice may bring back pictures that the phone has no memory for.
  if(compact)detail.textures=spare?'quarter':'half'
  return detail
}
export function strained(detail,strain){
  if(!strain)return detail
  const level=strain>1?'low':'medium'
  return {...detail,plants:level,distance:level,reflections:level}
}
// The title scene and the tools name a whole preset.
export const detailOf=quality=>typeof quality==='string'?presets[quality]||presets.high:quality

export const pixelBudget={minimum:450000,low:840000,medium:1550000,high:2650000,ultra:8300000}
export const shadowSize={low:1024,medium:2048,high:4096}
export const plantReach={minimum:.34,low:.55,medium:.8,high:1,ultra:1.35}
export const sceneReach={minimum:.4,low:.55,medium:.8,high:1,ultra:1.5}
// Buildings and walls stop here, in metres. The city beyond always shows.
export const blockReach={minimum:900,low:1400,medium:2100,high:2600,ultra:2600}
