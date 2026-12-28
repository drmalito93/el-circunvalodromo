import {icon} from '../icons.js'
// The voluntary tip on Patreon. The button leaves the menu if there
// is no address. Tips never unlock anything in the game.
export const patreon='https://www.patreon.com/c/DrMalito'
const texts={
  es:['Veci, gásteme un tinto','Aporte voluntario en Patreon',[
    'El juego es gratis, completo y para todos. Está hecho con IA y herramientas libres.',
    'Si le gustó y quiere apoyarlo, usted decide cuánto. Aportar no desbloquea nada en el juego.',
    '<b>¿Solo una vez?</b> Patreon renueva el cobro cada mes. Después de aportar, cancele la suscripción y no se le vuelve a cobrar.'],
    'Ir a Patreon'],
  en:['Veci, buy me a coffee','Voluntary support on Patreon',[
    'The game is free, complete and for everyone. It is made with AI and free tools.',
    'If you enjoyed it and want to support it, you choose how much. A tip unlocks nothing in the game.',
    '<b>Just once?</b> Patreon renews the charge every month. After your tip, cancel the membership and you will not be charged again.'],
    'Go to Patreon']
}
export const tipButton=(language,url=patreon)=>url?
  `<button class="tipButton" data-act="tip">${icon('coffee')}${texts[language][0]}</button>`:''
export function tipScreen(language,url=patreon){
  const [name,note,lines,go]=texts[language]
  return `<section class="page tipPage" lang="${language}">
    <header><h2>${name}</h2><p>${note}</p></header>
    ${lines.map(line=>`<p>${line}</p>`).join('')}
    <a class="gold" href="${url}" target="_blank" rel="noopener noreferrer">${icon('coffee')}${go}</a>
  </section>`
}
