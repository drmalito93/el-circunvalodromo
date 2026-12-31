import {own} from './variant.js'
import {inLivery} from './cars/index.js'
import {icon} from './icons.js'
import {current} from './i18n.js'

// Almanejo, the car channel behind the game. Its logo opens the channel.
export const channel='https://www.youtube.com/@Almanejo'
export const almanejoLogo='<img src="./circunvalar/almanejo.webp" alt="Almanejo" width="600" height="387" draggable="false">'
export const specialsName='Especiales Almanejo'

// The cars of the people of the channel. A car says `almanejo:true` beside its
// name, or in one of its liveries when only that paint is special.
const marked=car=>!!(car.almanejo||car.livery?.almanejo)
export const isSpecial=car=>own&&marked(car)
export const specialsOf=list=>!own?[]:list.flatMap(car=>car.almanejo?[car]:
  (car.liveries||[]).filter(livery=>livery.almanejo).map(livery=>inLivery(car,livery.id)))
export const sameSpecial=(a,b)=>a.id===b.id&&(!!a.almanejo||a.livery.id===b.livery.id)

// Every car with a special paint carries the badge, hidden in its other paints.
export const specialBadge=car=>!own||!marked(car)&&!car.liveries?.some(livery=>livery.almanejo)?'':
  `<a class="almanejo" id="almanejoBadge" href="${channel}" target="_blank" rel="noopener noreferrer"${isSpecial(car)?'':' hidden'}>${almanejoLogo}<b lang="und">${specialsName}</b>${icon('go')}</a>`
export const production=()=>
  `<p class="production"><span>${current()==='es'?'Una producción de':'A production by'}</span> <a href="${channel}" target="_blank" rel="noopener noreferrer" aria-label="Almanejo, YouTube">${almanejoLogo}</a></p>`
