import {icon,badge,finished} from './icons.js'
import {current} from './i18n.js'
import {localWeather,weatherProfiles} from './climate.js'
import {setText} from './hud.js'
import {placeOf} from './circunvalar/places.js'
import {roadOf,legOf,boardName} from './roads.js'
import {curvaLogo,curvaNote} from './curvaCiega.js'
import {drawRadar} from './radar.js'
import {topMultiplier,patience} from './hesi.js'

const $=id=>document.getElementById(id)
const header=(title,sub='')=>`<header>${badge}<h2>${title}</h2>${sub?`<p>${sub}</p>`:''}</header>`
const options=rows=>`<div class="options">${rows.map(([act,name,i])=>`<button data-act="${act}" data-option><span>${icon(i)}${name}</span>${icon('go')}</button>`).join('')}</div>`
export const score=n=>Math.round(n).toLocaleString(current()==='es'?'es-CO':'en-US')
// Speeds of the cameras are tenths of km/h.
export const kmh=n=>(n/10).toLocaleString(current()==='es'?'es-CO':'en-US',{minimumFractionDigits:1,maximumFractionDigits:1})
export const trapName='Ranking de los Valientes'
export const skies=['stage','circunvalar','avenueDusk','avenueNight','avenueShower','avenueNightRain']
export const levels=['low','normal','high']
const levelName={low:'Light traffic',normal:'Normal traffic',high:'Rush hour'}
export const modes=['free','hesi']
export const modeName={free:'Free Roam',hesi:'NO VECI'}
const about={
  free:'The whole avenue with traffic, no clock and no finish. At the end you carry on the other way. Choose the checkpoint on the map.',
  hesi:'Points for driving fast and passing close to the traffic. Each pass raises the multiplier. If you crash, the points go back to zero.'
}
const toPatios='One lane each way: overtake when nobody comes. At either end you turn around and keep your points. A crash clears them.'
const onSeptima={
  free:'From Calle 92 to La Caro with traffic, no clock and no finish. At the end you carry on the other way. Choose the checkpoint on the map.',
  hesi:'Two lanes up to Calle 187, then one each way almost to La Caro: overtake when nobody comes. At either end you turn around and keep your points.'
}
const onAutopista={
  free:'From La Caro to the Alto de Yerbabuena with traffic, no clock and no finish. At the bottom you go back onto the Autopista, past the speed camera.',
  hesi:'Two lanes on the Autopista, past the speed camera, then one each way up to the Alto de Yerbabuena. At either end you turn around and keep your points.'
}
const routeName={'autopista-yerbabuena':'Autopista, uphill','yerbabuena-autopista':'Autopista, downhill','norte-sur':'Circunvalar, southbound','sur-norte':'Circunvalar, northbound','calle92-caro':'Septimazo, northbound','caro-calle92':'Septimazo, southbound'}
const onLegs='One lane each way: overtake when nobody comes. You keep your points from one leg to the next. A crash clears them.'
function picker(what,label,value,own=false){
  return `<div class="setting" data-option data-pick="${what}"><span>${label}</span>
    <button aria-label="Previous ${label}" data-act="roamPick:${what},-1">${icon('left')}</button>
    <b${own?' lang="und"':''}>${value}</b><button aria-label="Next ${label}" data-act="roamPick:${what},1">${icon('right')}</button></div>`
}
export function roamScreen({pick,track,car,best,last=0,done=false}){
  const road=roadOf(track),choachi=road==='choachi',patios=road==='patios',septima=road==='septima',autopista=road==='yerbabuena',flag=done?finished+' ':''
  const sky=pick.sky==='stage'?localWeather(track):weatherProfiles[pick.sky]
  const free=pick.mode==='free'
  return `<section class="pane roamPage mapped ${pick.mode}"><div class="mapWindow"></div><div class="mapLayer"></div>${choachi?header(modeName[pick.mode]).replace('</header>',curvaLogo+'</header>'):header(modeName[pick.mode],patios?'Climb to Patios with traffic':septima?'Carrera Séptima with traffic':autopista?'Autopista Norte with traffic':'Avenida Circunvalar with traffic')}
    ${choachi?picker('way','Road',`${flag}<small>${legOf(track)}/${last}</small> ${track.name}`):patios?picker('way','Road',flag+track.name):picker('way',last?'Road':'Route',flag+(last?routeName[track.id]:track.id==='norte-sur'?'North to south':'South to north'))}
    ${free?picker('from','Start from',placeOf(pick.way,pick.from).name,true):''}
    ${picker('sky','Weather',sky.name)}
    ${picker('level','Traffic',levelName[pick.level])}
    ${picker('car','Car',car.name,true)}
    <p class="roamAbout">${choachi?onLegs:patios?toPatios:septima?onSeptima[pick.mode]:autopista?onAutopista[pick.mode]:about[pick.mode]}</p>
    ${pick.mode==='hesi'?`<p class="roamBest"><span>Best score</span> <b>${best?.points?score(best.points):'—'}</b> ${best?.car?`<small lang="und">${best.car}</small>`:''}</p>`:''}
    <button class="gold" data-act="roamStart" data-option><span>Start driving ${icon('go')}</span></button>
    <p class="roamBoards">${pick.mode==='hesi'?`<button class="hint roamBoard" data-act="board">${icon('board')} See the board</button>`:''}
      <button class="hint roamBoard" data-act="board:traps">${icon('camera')} <span lang="und">${trapName}</span></button></p>${choachi||patios?curvaNote:''}</section>`
}
export function roamPause({mode,hesi},v,ready,driving=true){
  const broken=!!v?.retired,choachi=roadOf(v?.track)==='choachi'
  return `<section class="pane">${header(broken?'Car out of action':'Paused',broken?v.condition.failure:modeName[mode])}
    ${mode==='hesi'?`<p class="roamBest"><span>Points</span> <b>${score(hesi.points)}</b> <span>Best score</span> <b>${score(Math.max(hesi.best,hesi.points))}</b></p>`:''}
    ${options([...(broken?[]:[['resume','Resume','play']]),...(driving?[['recover','Repair and return to the road','wrench']]:[]),
      ['photo','Photo mode','camera'],...(ready?[['replay','Instant replay','movie']]:[]),
      ...(choachi?[]:[['roamTurn','Turn around','return']]),['local','Change mode','settings'],...(broken?[]:[['settings','Settings','settings']]),['home','Main menu','home']])}</section>`
}
// The end of the last leg.
export function roamArrival({run,hesi}){
  return `<section class="pane">${header('You made it to Choachí',boardName.choachi)}
    <p class="roamBest"><span>Points</span> <b>${score(run?.points??0)}</b> <span>Best score</span> <b>${score(hesi.best)}</b></p>
    ${options([['roamAgain','Drive it again','return'],['board','See the board','board'],['local','Change mode','settings'],['home','Main menu','home']])}</section>`
}
export function showRoamHud({mode,hesi}){
  const box=$('roamHud')
  box.hidden=false
  $('radar').hidden=mode!=='hesi'
  box.className=mode
  box.innerHTML=mode==='hesi'?`<div class="hesiScore"><b id="hesiPoints" lang="und">0</b><span id="hesiTimes" lang="und">×1</span><i></i></div>
    <small><span>Best score</span> <b id="hesiBest" lang="und">${score(hesi.best)}</b></small><div id="hesiCall" aria-live="polite"></div><div id="hesiShout" lang="und"></div>`:''
  return drawRoamHud({mode,hesi})
}
let until=0
export function call(text,kind=''){
  const el=$('hesiCall')
  if(!el)return
  el.className=''
  void el.offsetWidth
  el.innerHTML=text
  el.className='show '+kind
  until=performance.now()+1500
}
// The shouts of NO VECI, larger than the points and a little crooked.
let quiet=0
export function shout(text,kind=''){
  const el=$('hesiShout')
  if(!el)return
  el.className=''
  void el.offsetWidth
  el.textContent=text
  el.style.setProperty('--tilt',(Math.random()*6-3).toFixed(1)+'deg')
  el.className='show '+kind
  quiet=performance.now()+(kind==='wreck'?2600:1800)
}
export function drawRoamHud({mode,hesi},v){
  if(mode!=='hesi')return
  if(v)drawRadar($('radar'),v)
  $('hesiPoints').textContent=score(hesi.points)
  $('hesiTimes').textContent='×'+hesi.multiplier.toFixed(hesi.multiplier%1?2:0).replace(/0$/,'')
  $('hesiTimes').style.setProperty('--heat',(hesi.multiplier-1)/(topMultiplier-1))
  $('roamHud').querySelector('i').style.transform='scaleX('+hesi.left/patience+')'
  setText($('hesiBest'),score(Math.max(hesi.best,hesi.points)))
  if(until&&performance.now()>until){until=0;$('hesiCall').className=''}
  if(quiet&&performance.now()>quiet){quiet=0;$('hesiShout').className=''}
}
export const hideRoamHud=()=>{$('roamHud').hidden=$('radar').hidden=true}

// The speed cameras: a word on the way in, then the reading.
let trapTimer=0
export function trapCall(html,{kind='',flash=false,time=5000}={}){
  const box=$('trapCall'),light=$('trapFlash')
  clearTimeout(trapTimer)
  box.className=''
  if(flash){light.className='';void light.offsetWidth;light.className='show'}
  void box.offsetWidth
  box.innerHTML=html
  box.className='show '+kind
  trapTimer=setTimeout(()=>{box.className=''},time)
}
export const trapAhead=metres=>`<small>${icon('camera')} Speed camera ahead</small><b lang="und">${metres} m</b>`
export const trapReading=({speed},best,note='')=>`<small>${icon('camera')} Speed camera</small><b lang="und">${kmh(speed)} <i>km/h</i></b>
  <span>${speed>best?'New record':`<span>Your best</span> <span lang="und">${kmh(best)} km/h</span>`}</span><span id="trapNote">${note}</span>`
export const hideTrap=()=>{clearTimeout(trapTimer);$('trapCall').className='';$('trapFlash').className=''}
