import {assembledInColombia} from './brands.js'
import {wordmark} from './wordmark.js'
import {own} from './variant.js'
import {assetURL} from './assetBytes.js'
const paths={
  wrench:'<path d="M22 6a6 6 0 0 1-7.5 7.7l-7.3 7.2a3 3 0 0 1-4.1-4.1l7.2-7.3A6 6 0 0 1 18 2l-4 4 4 4Z"/><circle cx="5.6" cy="18.4" r=".55"/>',
  sign:'<path d="M12 1.8 22.2 12 12 22.2 1.8 12zM12 7v6m0 3.4v.1"/>',
  time:'<circle cx="12" cy="14" r="8"/><path d="M10 2h4m-2 0v4m5 1 2-2m-7 9 3-4"/><circle cx="12" cy="14" r=".7"/>',
  rally:'<path d="M4 22V4m0 1c6-6 10 5 17-1v11c-7 6-11-5-17 1"/><path fill="currentColor" stroke="none" d="M4 5q2-2 5-1v5.5q-3-1-5 1zm5 4.5q3 1 6 2V17l-6-2zm6-3.5q3 1 6-2v5.5q-3 3-6 2z"/>',
  board:'<path d="M7 3h10v7a5 5 0 0 1-10 0zM7 5H3v2a4 4 0 0 0 4 4m10-6h4v2a4 4 0 0 1-4 4m-5 4v4m-4 2h8"/>',
  duel:'<path d="M3 21 17 3m4 18L7 3M7 3H2v6h5zm10 0h5v6h-5z"/>',
  garage:'<path d="M2 21V7l10-5 10 5v14M6 21V10h12v11m-12-7h12M6 18h12"/>',
  settings:'<circle cx="12" cy="12" r="3.3"/><path d="M10 2h4l.6 2.4 2 .9 2.2-1.1 2.7 3.7-1.8 1.8.4 2.4 2 1.4-1.5 4.2-2.6-.3-1.7 1.6-.1 2.6H8.1L8 19l-1.8-1.6-2.6.3-1.5-4.2 2-1.4.4-2.4-1.8-1.8 2.7-3.7 2.2 1.1 1.9-.9z"/>',
  on:'<path d="M3 9h4l5-4v14l-5-4H3zm13-1a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
  off:'<path d="M3 9h4l5-4v14l-5-4H3zm13 1 5 5m0-5-5 5"/>',
  full:'<path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/>',
  headset:'<path d="M4 7h16a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-4l-2.4-3.2a2 2 0 0 0-3.2 0L8 18H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zM6 7V5h12v2"/>',
  share:'<path d="M12 15V2.5M8 6l4-3.5L16 6M8 10H5v11.5h14V10h-3"/>',
  more:'<path d="M12 5v14M5 12h14"/>',less:'<path d="M5 12h14"/>',
  aim:'<circle cx="12" cy="12" r="6"/><path d="M12 2v5m0 10v5M2 12h5m10 0h5"/>',
  plus:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8m-4-4h8"/>',
  exit:'<path d="M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6"/>',
  next:'<path d="M9.5 18V5.5L17 4v5M9.5 9 17 7.5"/><circle cx="7" cy="18" r="2.5"/><path d="m14 13 4 3.5-4 3.5zm6.5 0v7"/>',
  keys:'<rect x="1" y="5" width="22" height="14" rx="2"/><path d="M5 9h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M5 12h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1m3.4 0h.1M8 15h8"/>',
  pause:'<path d="M9 5v14m6-14v14" stroke-width="3"/>',
  movie:'<rect x="2" y="5" width="13.5" height="14" rx="2"/><path d="M15.5 10 22 6v12l-6.5-4Z"/>',
  minusFive:'<path d="M4.6 9a8.6 8.6 0 1 1-.7 7M4.4 4v5h5"/><path d="M14.2 9h-4l-.35 3.2c5.5-1.6 6.1 5.2 1.6 4.7-.81-.08-1.5-.44-1.87-.87" stroke-width="1.55"/>',
  plusFive:'<path d="M19.4 9a8.6 8.6 0 1 0 .7 7m-.5-12v5h-5"/><path d="M14.2 9h-4l-.35 3.2c5.5-1.6 6.1 5.2 1.6 4.7-.81-.08-1.5-.44-1.87-.87" stroke-width="1.55"/>',
  left:'<path d="m15 6-6 6 6 6"/>',right:'<path d="m9 6 6 6-6 6"/>',
  go:'<path d="m6 5 6 7-6 7m7-14 6 7-6 7" stroke-width="2.8" stroke-linejoin="miter"/>',
  return:'<path d="M20 5v10H4m5-5-5 5 5 5"/>',
  back:'<path d="m10 5-7 7 7 7m-7-7h18"/>',
  play:'<path d="M6 3l14 9-14 9z" fill="currentColor" stroke="none"/>',
  camera:'<path d="M7 6l2-3h6l2 3h3a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/><circle cx="12" cy="13" r="4.3"/><path d="M19 9h.05"/>',
  restart:'<path d="M3 4v6h6m-6 0a9 9 0 1 1 .6 6"/>',
  home:'<path d="M2 11 12 3l10 8M5 9v12h14V9M10 21v-7h4v7"/>',
  recover:'<path d="m7 3-4 18M17 3l4 18M12 3v3m0 3v4m0 4v4"/>',
  road:'<path d="M7 3 2 21M17 3l5 18M12 4v3m0 4v3m0 4v3"/>',
  rain:'<path d="M4.6 15.3A4 4 0 0 1 5 7.7a6.4 6.4 0 0 1 12.4.4A3.8 3.8 0 0 1 19 15.4M8 14l-2 5m7-5-3 8m8-8-2 5"/>',
  moon:'<path d="M20 14.2A8.4 8.4 0 0 1 9.8 4a8.4 8.4 0 1 0 10.2 10.2Z"/>',
  sun:'<circle cx="12" cy="12" r="5"/><path d="M12 1V4M12 20v3M1 12h3M20 12h3M4 4l2.2 2.2M17.8 17.8 20 20M4 20l2.2-2.2M17.8 6.2 20 4"/>',
  mountain:'<path d="M2 20 12 3l10 17zm5-9 4 2 3-3 3 2"/>',
  mouse:'<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v3"/>',
  arrow:'<path d="M12 19V5m-6 6 6-6 6 6"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.1"/>',
  lamp:'<path d="M12 4.5c-5 0-9 2.6-9 7.5s4 7.5 9 7.5c1.6-4.8 1.6-10.2 0-15zM16.5 6.5l5-1M17 10.2h5M17 13.8h5M16.5 17.5l5 1"/>',
  lock:'<rect x="4" y="10.5" width="16" height="11" rx="2"/><path d="M7.5 10.5V7a4.5 4.5 0 0 1 9 0v3.5m-4.5 4v3"/>',
  coffee:'<path d="M4 9.5h13v5.5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 11h1.6a2.4 2.4 0 0 1 0 4.9h-1.8M8 6.5c-1.2-1.5 1.2-2.3 0-4M12.7 6.5c-1.2-1.5 1.2-2.3 0-4"/>',
  check:'<path d="m4 12 6 6L20 6"/>',
}
export function icon(name){return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${paths[name]||''}</svg>`}
// The chequered flag of whatever the player has already completed. The pole
// and the edge take the colour of the text, so it reads on dark and on gold.
export const finished=`<svg class="finished" role="img" aria-label="Completed" viewBox="0 0 24 24"><path fill="#fff" d="M4 3h18v13H4z"/>
  <path fill="#10171c" d="M4 3h4.5v4.33H4zm9 0h4.5v4.33H13zM8.5 7.33H13v4.34H8.5zm9 0H22v4.34h-4.5zM4 11.67h4.5V16H4zm9 0h4.5V16H13z"/>
  <path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M3 22V3h19v13H3"/></svg>`
// The marks of the social networks, drawn solid or with their own weight.
const brands={
  X:'<path fill="currentColor" d="M14.2 10.3 21.7 1.8h-1.8l-6.5 7.4-5.2-7.4h-6l7.9 11.2-7.9 9h1.8l6.9-7.9 5.5 7.9h6zm-2.4 2.8-.8-1.1L4.6 3.2h2.7l5.2 7.3.8 1.1 6.6 9.3h-2.7z"/>',
  Instagram:'<g fill="none" stroke="currentColor" stroke-width="2.1"><rect x="2.5" y="2.5" width="19" height="19" rx="5.6"/><circle cx="12" cy="12" r="4.4"/></g><circle cx="17.4" cy="6.6" r="1.35" fill="currentColor"/>',
}
export const brandIcon=name=>`<svg aria-hidden="true" viewBox="0 0 24 24">${brands[name]}</svg>`
const colours=(name,style='')=>`<span class="flag${style}" aria-label="${name}"><i></i><i></i><i></i></span>`
export const colombia=colours('Colombia',' colombian')
// In El Circunvalódromo the flag says where the car was assembled, for the
// cars where that is known.
export const flag=car=>car&&assembledInColombia(car)?colombia:own&&car&&!car.id.startsWith('1300-')?'':colours('Romania')
// El Circunvalódromo has its own name and mark.
export const ownMark=own?
  `<img class="ownMark" src="${assetURL('/circunvalar/logo.webp')}" alt="El Circunvalódromo by Dr Malito" width="960" height="532">`:''
export const badge=`<div class="brand">${ownMark||wordmark}</div>`
export {wordmark}
