import {icon} from './icons.js'

// The road to Choachí comes from Curva Ciega, the game by Anabelle Handdoek.
// Juan wants its name and logo on the NO VECI legs, and this line, which opens
// the game, on every page where a stage of these roads is chosen.
const site='https://curvaciega.heyanabelle.com'
export const curvaLogo='<p class="curvaLogo"><img src="./circunvalar/curva-ciega.svg" alt="Curva Ciega" width="1241" height="188" draggable="false"></p>'
export const curvaNote=`<a class="curvaNote" href="${site}" target="_blank" rel="noopener"><span>Roads to Choachí and La Calera adapted from Curva Ciega, a game by Anabelle Handdoek</span> ${icon('go')}</a>`
// The rally and the zones that drive these roads.
export const borrowed=track=>!!track.path?.some(([road])=>road==='CHO'||road==='CAL')
