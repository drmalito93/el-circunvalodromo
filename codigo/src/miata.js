import {assetURL} from './assetBytes.js'
import {current} from './i18n.js'
// The Miata gang calls on Wednesdays, by the clock of whoever plays. It shows
// over the game modes, once each time the game is opened.
export const isWednesday=(date=new Date())=>date.getDay()===3
const greetings={
  es:['El combo de los Miatas te ofrece Chocoleche. Volverán el próximo miércoles.','Gracias Miata Gang'],
  en:['Miata gang offers you choccy milk. They shall return next Wednesday.','Thank U Miata Gang']
}
// Both arrive already in their language. `behind` is the page it covers,
// which stays in view but cannot be used.
export function miataScreen(behind,language=current()){
  const [text,thanks]=greetings[language]
  return `<div inert>${behind.replaceAll(' data-option','')}</div>
    <section class="miata" role="dialog" aria-modal="true" aria-label="${text}" lang="${language}"><div>
      <img alt="${text}" draggable="false" width="1024" height="532" src="${assetURL(`/circunvalar/miata/${language}.webp`)}">
      <button class="gold" data-act="miata" data-option>${thanks}</button></div></section>`
}
