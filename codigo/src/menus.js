import {detailChoices} from './detail.js'
import {controlRows} from './stageGuide.js'
import {inspection} from './service.js'
import {serviceTime} from './damage.js'
import {assetURL} from './assetBytes.js'
import {icon,brandIcon,flag,colombia,badge,wordmark,ownMark,finished} from './icons.js'
import {stages,rallyStages,zoneStages} from './stages.js'
import {curvaNote,borrowed} from './curvaCiega.js'
import {zones,zoneOf} from './circunvalar/zones.js'
import {surfaceName} from './surface.js'
import {eventPhoto,roadSurvey,bindSurvey,distance,stageNumber} from './itinerary.js'
import {localWeather} from './climate.js'
import {own} from './variant.js'
import {phone,standalone} from './phone.js'
import {brandLogo} from './brandLogos.js'
import {brandOf,modelOf,brandsOf,assembledInColombia} from './brands.js'
import {current} from './i18n.js'
import {specialBadge,specialsOf,specialsName,sameSpecial,almanejoLogo,production} from './almanejo.js'
import {tracks} from './circunvalar/tracks.js'
import {credits} from './circunvalar/credits.js'
import {tipButton,modButton} from './circunvalar/tip.js'
import {recordKey,rallyKey,rallyTime,difference,time} from './timing.js'
export {time,zoneOf,zones}
export const km=t=>distance(t.length)
export const optionRow=(act,name,i)=>`<button data-act="${act}" data-option><span>${icon(i)}${name}</span>${icon('go')}</button>`
const options=rows=>`<div class="options">${rows.map(row=>optionRow(...row)).join('')}</div>`
const header=(name,sub='')=>`<header>${badge}<h2>${name}</h2>${sub?`<p>${sub}</p>`:''}</header>`
const rallyName=own?'Rally Frailejones':'Full rally'
const events=[...(own?[['local','Play locally','play'],['duels','Multiplayer','duel']]:
  [['trial','Time trial','time'],['rally',rallyName,'rally']]),['garage','Garage','garage'],
  ...(own?[['board','Leaderboards','board']]:[]),['settings','Settings','settings']]
export const homeIndex=act=>events.findIndex(event=>event[0]===act)
// What one driver can do alone, each with the photograph of a stage.
export const localModes=[
  ['trial','Time trial','time','One stage against the clock.','sur-norte'],
  ['rally',rallyName,'rally','Stages of its own, on tarmac and dirt. The times add up.','rally-camino-viejo'],
  ['roam:hesi','NO VECI','sign','Pass close to the traffic, score points and do not crash.','candelaria-javeriana'],
  ['roam:free','Free Roam','road','The Circunvalar or the Septimazo with traffic, at your own pace.','calle92-javeriana'],
  ['cup','Circuitos de Carreras','board','Closed circuits against five rivals, from 1 to 10 laps.','circuitos']]
export const modeIndex=act=>localModes.findIndex(mode=>mode[0]===act)
export function modesScreen(){
  return `<section class="modesPage">${header('Play locally','Choose a game mode')}
    <nav class="modes" aria-label="Game mode">${localModes.map(([act,name,i,about,stage])=>
      `<button data-act="${act}" data-option><img alt="" draggable="false" src="${eventPhoto(stages.find(t=>t.id===stage)??{id:stage,andes:true})}">
        <strong>${icon(i)}<span>${name}</span></strong><small>${about}</small></button>`).join('')}</nav></section>`
}
const socials=[['X','https://x.com/isjuanma'],['Instagram','https://www.instagram.com/isjuanma/']]
// GameHunt's own badge and markup, so the site can find its link. It leaves the menu when the image cannot load.
const gameHunt=`<div class="gameHunt"><a href="https://gamehunt.lol/g/el-circunvalo-dromo-by-dr-malito-36d8?utm_source=badge" target="_blank" rel="noopener"><img src="https://gamehunt.lol/badge.svg" alt="El Circunvalódromo by Dr Malito is featured on GameHunt" width="220" height="52" onerror="this.closest('.gameHunt').hidden=true"></a></div>`
export function home(car,lightMode=false){
  const tag=car?.livery?.year||car?.number
  return `<section class="startLine">
    ${ownMark?`<h1 class="own">${ownMark}</h1>
    <div class="underMark" lang="${current()}">
      ${production()}
      <p class="variant">${current()==='es'?'Prueba no oficial, basada en':'Unofficial test, based on'} 1300Rally</p>
      <p class="socials"><span>${current()==='es'?'Sígueme':'Follow me'}</span>${socials.map(([name,url])=>
        `<a href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${name} @isjuanma" title="${name}">${brandIcon(name)}<b>@isjuanma</b></a>`).join('')}</p>
      <div class="support">${tipButton(current())}${modButton(current())}</div>
      ${gameHunt}
    </div>`:
      `<h1 aria-label="1300Rally">${wordmark}</h1>`}
    ${car?`<button class="entrant" data-act="garage" aria-label="Inspect ${car.name} in the garage">
      <b class="${car.livery?.year?'year':''}">${tag}</b>
      <span><strong>${car.name}</strong><small>${car.livery?.name||car.era}  &nbsp;·&nbsp; ${car.power}</small></span>
    </button>`:''}
    <nav class="opening${own?' five':''}" aria-label="Main menu">
      ${events.map(([act,name,i])=>`<button data-act="${act}" data-option>
       ${icon(i)}<span>${name}</span>${act==='duels'?'<em id="duelNews" hidden></em>':''}${icon('go')}</button>`).join('')}
    </nav>
    ${lightMode?'<button data-act="reload" data-option class="lighter">Light mode · Restore standard graphics</button>':''}
  </section>`
}
export function filmScreen(kind,v,index,car,score){
  const start=kind==='start',t=v.track
  const subtitle=start?`<b>${km(t)}</b> &nbsp; / &nbsp; ${surfaceName(t)} &nbsp; / &nbsp; ${t.startAltitude} m`:
    `<b>${score.rallyBest?'Rally best':score.best&&!score.complete?'Personal best':score.complete?'Combined time':'Stage time'}</b> &nbsp; / &nbsp; #${car.number} &nbsp; ${car.name}`
  const kicker=start?stageNumber(index)+' &nbsp; / &nbsp; '+t.region:
    score.complete?(own?rallyName:'Raliul Carpaților')+' &nbsp; / &nbsp; Finish':stageNumber(index)+' &nbsp; / &nbsp; '+t.name
  return `<div class="raceFilm ${kind}">
    <div class="caption"><p><i></i>${kicker}</p>
      <h2>${start?t.name:time(score.complete?score.total:v.time)}</h2>
      <small>${subtitle}</small>
    </div>
    <div class="shutter"></div>
    <div class="filmProgress"></div>
    <button class="skipFilm" data-act="skip" title="Skip (Enter, Space or Esc)"><kbd>Enter</kbd> Skip ${icon('go')}</button>
  </div>`
}
function paintDial(car,keys=false){
  if(!(car?.liveries?.length>1))return ''
  return `<nav class="paintDial" aria-label="Change livery">
      <button aria-label="Previous livery" aria-keyshortcuts="Q" data-act="cycle:-1" title="Previous livery (Q)">${icon('left')}${keys?'<kbd>Q</kbd>':''}</button>
      <span id="paintReadout" aria-live="polite">${paintReadout(car)}</span>
      <button aria-label="Next livery" aria-keyshortcuts="E" data-act="cycle:1" title="Next livery (E)">${keys?'<kbd>E</kbd>':''}${icon('right')}</button>
    </nav>`
}
export function controlsFooter(kind,full,car){
  const help=`<button class="hint" data-act="controls">${icon('keys')} Controls</button>`
  const back='<button class="hint" data-act="back"><kbd>Esc</kbd> Back</button>'
  const nav=`<span class="hint"><kbd>↑</kbd><kbd>↓</kbd> Navigate</span><span class="hint"><kbd>Enter</kbd> Select</span>`
  if(kind==='home')return `<aside><span class="hint"><kbd>←</kbd><kbd>→</kbd> Navigate</span><span class="hint"><kbd>Enter</kbd> Select</span></aside><aside>${own?`<button class="hint" data-act="language" lang="${current()==='es'?'en':'es'}">${current()==='es'?'English':'Español'}</button>`:''}<button class="hint" data-act="credits">Credits</button>${help}</aside>`
  if(kind==='brands'||kind==='modes')return `<aside>${back}<span class="hint"><kbd>←</kbd><kbd>→</kbd> Navigate</span><span class="hint"><kbd>Enter</kbd> Select</span></aside>`
  if(kind==='garage'){
    const change=car.liveries?.length>1
    return `<aside class="garageKeys">${back}<span class="hint"><kbd>↑</kbd><kbd>↓</kbd> Car</span>
      ${change?'<span class="hint liveryKeys"><kbd>Q</kbd><kbd>E</kbd> Livery</span>':''}
      <button id="panelSwitch" data-act="panel" class="hint" aria-keyshortcuts="H" hidden><kbd>H</kbd><span></span></button>
      <button id="lampSwitch" data-act="lamps" class="hint" aria-keyshortcuts="L"><kbd>L</kbd>${icon('lamp')}<span></span></button>
    </aside>
    ${paintDial(car)}
    <span class="hint garageMouse">${icon('mouse')} Drag to rotate · Scroll to zoom</span>`
  }
  if(kind==='stages')return `<aside>${back}<span class="hint"><kbd>↑</kbd><kbd>↓</kbd> ${full?'Preview':'Stage'}</span>${own&&!full?'<span class="hint"><kbd>←</kbd><kbd>→</kbd> Zone</span>':''}${own&&!full?'':`<span class="hint"><kbd>Enter</kbd> ${full?'Start rally':'Start stage'}</span>`}</aside>${paintDial(car,true)}<aside>${own&&!full?`<button class="hint" data-act="board">${icon('board')} Leaderboards</button>`:''}${help}</aside>`
  if(kind==='duels')return `<aside>${back}${nav}<span class="hint"><kbd>←</kbd><kbd>→</kbd> Adjust</span></aside>${paintDial(car)}`
  if(kind==='duel'||kind==='cupFriends')return `<aside>${back}${nav}</aside>`
  if(kind==='lobby')return `<aside><button class="hint" data-act="duelLeave"><kbd>Esc</kbd> Leave the race</button>${nav}</aside>`
  if(kind==='roam'||kind==='cup')return `<aside>${back}${nav}<span class="hint"><kbd>←</kbd><kbd>→</kbd> Adjust</span></aside>${paintDial(car)}`
  if(kind==='split')return `<aside>${back}${nav}<span class="hint"><kbd>←</kbd><kbd>→</kbd> Adjust</span></aside>`
  const tip=own?tipButton(current()):''
  if(kind==='versus'||kind==='cupEnd')return `<aside>${nav}</aside>`
  if(kind==='duoEnd')return `<aside>${nav}</aside>${tip}`
  if(kind==='board')return `<aside>${back}<span class="hint"><kbd>↑</kbd><kbd>↓</kbd> Table</span><span class="hint"><kbd>Q</kbd><kbd>E</kbd> List</span><span class="hint"><kbd>←</kbd><kbd>→</kbd> Car</span></aside>`
  if(isSettings(kind))return `<aside>${back}<span class="hint"><kbd>←</kbd><kbd>→</kbd> Adjust</span></aside>${help}`
  if(kind==='controls'||kind==='credits'||kind==='physics'||kind==='tip'||kind==='error')return back
  if(kind==='results')return `<aside>${nav}</aside>${tip}<aside>
    ${full?'<button class="hint" data-act="details"><kbd>S</kbd> <span>Stage sectors</span></button>':''}
    <button class="hint" data-act="finishPhoto"><kbd>K</kbd> Save photo</button></aside>`
  if(kind==='miata')return ''
  if(kind==='duoPause')return `<aside>${nav}</aside>`
  if(kind==='pause')return `<aside>${nav}</aside>${kind==='pause'?help:''}`
  return ''
}
export function creditsScreen(){
  return `<section class="page creditsPage">
    ${header('Credits')}
    <div class="sources" tabindex="0">${own?credits(current()):`
      <article><h3>Car &amp; stages</h3>
        <p>Eight Dacias on five roads inspired by Romania. The 1300 draws on period photos, the 1973 <i>Motor</i> road test and FIA form 630. R100 and the Renault 807-20 Gordini conversion are fictional entries. A preserved 1976 Break inspired the wagon. The 1410 Sport is a late long-door coupé. The 1100 S uses the 1971 rear-engined competition tune.</p>
        <p>In the 1304 Papuc, the driver engages the front axle on loose or wet ground at low speed. Rear drive resumes at 40 km/h or when you pull the handbrake. The 1304 workshop manual supplied the axle weights and ratios. The fictional 1304 R pairs a 133 PS K4M RS with full-time four-wheel drive. Its hydraulic handbrake releases the rear drive. Chassis tuning and power curves are estimates.</p>
        <p>Body and headlamp profiles adapted from <a href="https://sketchfab.com/3d-models/renault-12-f8c26a68a3dd45b492d6d9a33cda6fcd" target="_blank" rel="noopener noreferrer">Renault 12</a> by boitaloran, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>. We rescaled the sections and reshaped them for the Dacia.</p>
        <p>Spectator heads use reworked profiles and textures from Grab3D’s <a href="https://grab3d.com/models/anatomy/human-head/" target="_blank" rel="noopener noreferrer">Human Head</a> and <a href="https://grab3d.com/models/characters/woman-base-character/" target="_blank" rel="noopener noreferrer">Woman Base Mesh</a> (CC0).</p>
        <p>Poly Haven provided the CC0 environment maps, texture scans and rock models.</p>
      </article>
      <article><h3>Sound</h3>
        <p>All 73 effects were created with OpenAI Sound and edited for 1300Rally. The engines are interpretations of the period cars.</p>
        <p>Engine speed, wheel contact and the weather control the mix. Pace notes are visual only.</p>
      </article>
      <article><h3>Technology</h3>
        <p>Three.js · WebGL 2 · Web Audio</p>
        <p><a href="https://github.com/raduparvete/1300Rally" target="_blank" rel="noopener noreferrer">Source code</a> (MIT) · <a href="https://github.com/raduparvete/1300Rally/blob/main/ASSETS.md" target="_blank" rel="noopener noreferrer">Original assets and credits</a> (CC BY 4.0)</p>
        <p>Replay clips use WebCodecs and <a href="https://github.com/Vanilagy/mediabunny/releases/tag/v1.66.8" target="_blank" rel="noopener noreferrer">Mediabunny</a> (MPL 2.0).</p>
        <p>Barlow and Barlow Condensed by the Barlow Project Authors. Archivo Black by the Archivo Black Project Authors.</p>
      </article>
      <article><h3>Av. Circunvalar data</h3>
        <p>Road axis, 2025 terrain model, 2025 aerial photographs and building footprints from Unidad Administrativa Especial de Catastro Distrital, Bogotá, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>. Smoothed, resampled and simplified. Façades, trees and signs are approximate.</p>
      </article>
      <article class="surveyCredit"><h3>Mountain terrain</h3>
        <p>Contains modified Copernicus Sentinel data 2024.</p>
        <p>GLO-30 elevation data produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA&#59; all rights reserved.</p>
      </article>`}
    </div>
  </section>`
}
function photograph(t,car){
  const src=eventPhoto(t,car)
  return src?`<img class="stagePhoto" data-of="${t.id}" draggable="false" alt="" src="${src}">`:`<div class="stagePhoto" data-of="${t.id}"></div>`
}

// Swap the in-game photos in place. Keep the driver's selected stage,
// inspected corner, scroll position and current best on screen.
export function previewLivery(ui,car){
  for(const kind of ['.stageShots img','.tileShot'])ui.querySelectorAll(kind).forEach(photo=>{
    const src=eventPhoto(stages.find(t=>t.id===photo.dataset.of),car)
    if(src)photo.src=src
  })
  ui.querySelector('.entryLine span:last-child').textContent='#'+car.number
}

// A name that wraps keeps its dash at the end of the first line.
const onTwoLines=name=>name.replace(' –','\u00a0–')
// The chosen stage in large type, for screens too short for the list.
function stageFacts(t){
  const weather=localWeather(t)
  return `<h3>${onTwoLines(t.name)}</h3><p>${t.region}</p>
    <ul><li><b>${km(t)}</b></li><li>${icon('road')}<span>${t.notes.length} corners</span></li>
    <li>${icon(weather.rain>0?'rain':weather.night?'moon':'sun')}<span>${weather.name}</span></li></ul>`
}
export function previewStage(ui,t,idx,full,records,car,onMove){
  const boxes=ui.querySelectorAll('.specialStage')
  const container=ui.querySelector('.roadSurvey')
  if(container.dataset.stage===t.id)return
  const behavior=container.dataset.stage?'smooth':'instant'
  container.dataset.stage=t.id
  boxes.forEach((b,j)=>b.setAttribute('aria-pressed',j===idx))
  ui.querySelectorAll('.stagePhoto').forEach(el=>el.classList.toggle('show',el.dataset.of===t.id))
  container.classList.remove('inspectRoute')
  container.innerHTML=roadSurvey(t)
  if(own)container.querySelector('.fieldNotes').insertAdjacentHTML('afterbegin',`<img class="stageThumb" alt="" draggable="false" src="${eventPhoto(t,car)}">`)
  ui.querySelector('.stageFacts').innerHTML=stageFacts(t)
  const list=ui.querySelector('.stagesList'),tile=boxes[idx]
  // Only the sideways strip of a phone and the zones with many stages have anywhere to slide.
  list.scrollTo({left:tile.offsetLeft-(list.clientWidth-tile.offsetWidth)/2,top:tile.offsetTop-(list.clientHeight-tile.offsetHeight)/2,behavior})
  bindSurvey(container,t,onMove)
  const best=records[full?rallyKey:recordKey(t)]
  ui.querySelector('.bestTime').textContent=best?time(full?rallyTime(best):best.time):'No time yet'
}

// The rows of the stage page: the legs of the rally, or one zone at a time.
export const stageRows=(full,zone=0)=>full?rallyStages:own?zoneStages[zone]:stages
// `done` tells whether the player has finished a stage, in any car.
export function stagesScreen(full,records,car,zone=0,done=()=>false) {
  const rows=stageRows(full,zone),total=distance(rows.reduce((m,t)=>m+t.length,0))
  const hint=full?`All ${rows.length} stages in order · ${total}`:own?zones[zone].about:'Choose a stage'
  const number=(t,i)=>String((own&&!full?stages.indexOf(t):i)+1).padStart(2,'0')
  return `<section class="itinerary${own?' mapped':''}${full?' rally':''}${own&&!full&&rows.length>6?' many':''}" style="--rows:${rows.length}">
    <div class="stageShots">${rows.map(t=>photograph(t,car)).join('')}</div>
    ${own?'<div class="mapWindow"></div><div class="mapLayer"></div>':''}
    ${header(full?rallyName:'Time trial',hint)}
    ${own&&!full?`<nav class="zones" aria-label="Zone">${zones.map(({name},i)=>
      `<button data-act="zone:${i}" aria-pressed="${i===zone}"><span>${name}</span><small lang="und">${zoneStages[i].length}</small></button>`).join('')}</nav>`:''}
    <nav class="stagesList" aria-label="${full?'Preview a stage':'Choose a stage'}">
      ${rows.map((t,i)=>`<button class="specialStage" data-act="stage:${i}" data-option>
        ${eventPhoto(t,car)?`<img class="tileShot" data-of="${t.id}" draggable="false" alt="" src="${eventPhoto(t,car)}">`:''}
        <span class="serial"><small>SS</small>${number(t,i)}</span>
        <span class="stageLabel"><strong>${onTwoLines(t.name)}</strong><span>${t.region}</span></span>
        <b>${done(t)?finished:''}${km(t)}</b>
      </button>`).join('')}
    </nav>
    <div class="stageFacts"></div>
    <div class="roadSurvey"></div>
    <div class="signOn">
      <button class="entryLine" data-act="chooseCar" aria-label="Change car, ${car.name}, ${car.power}">${flag(car)} <b>${car.name}</b> <span>#${car.number}</span></button>
      <div class="personalBest"><span>${full?'Rally best':'Personal best'}</span><b class="bestTime"></b></div>
      <button class="gold" data-act="start"><span>${full?'Start rally':'Start stage'} ${icon('go')}</span></button>
    </div>
    ${rows.some(borrowed)?curvaNote:''}
  </section>`
}
function chipColour(hex){
  const [r,g,b]=hex.slice(1).match(/../g).map(s=>parseInt(s,16))
  return .3*r+.59*g+.11*b>133?'#151920':'#fff9e8'
}
function swatch(entry){
  return `<i style="--base:${entry.colour};--mark:${entry.accent};--ink:${chipColour(entry.colour)}">${entry.number}</i>`
}
export function paintReadout({livery}){
  return `${swatch(livery)}<b>${livery.name}</b>`
}
const listed=names=>new Intl.ListFormat(current(),{type:'conjunction'}).format(names)
// What a locked car asks for, and how far along the driver is.
function lockNote({prizes,progress,offline,zone,race,goal,best}){
  if(race)return `<section class="lockNote" role="status"><h3>${icon('lock')} <span>Locked car</span></h3>
    <p>To unlock it, win a race in Circuitos de Carreras on Medium difficulty or higher.</p>
    <p>Any circuit, any car and any number of laps count.</p>
    <p>You can already drive it in Multiplayer.</p>
    <button class="gold" data-act="cup"><span>Circuitos de Carreras ${icon('go')}</span></button></section>`
  if(goal)return `<section class="lockNote" role="status"><h3>${icon('lock')} <span>Locked car</span></h3>
    <p>${`To unlock it, score more than ${goal.toLocaleString('en-US')} points in one NO VECI run.`}</p>
    <p class="lockPrizes"><span>Best score</span> <b lang="und">${best.toLocaleString(current()==='es'?'es-CO':'en-US')}</b></p>
    <p>You can already drive it in Multiplayer.</p>
    <button class="gold" data-act="roam:hesi"><span>NO VECI ${icon('go')}</span></button></section>`
  return `<section class="lockNote" role="status"><h3>${icon('lock')} <span>Locked car</span></h3>
    <p>${offline?'Finish these time trial stages to unlock it.':'To unlock it, finish these time trial stages and publish your times on the leaderboard.'}</p>
    <ol>${progress.map(({stage,done})=>`<li class="${done?'done':''}"><span>${stage.name}</span> ${done?icon('check'):'<small>Pending</small>'}</li>`).join('')}</ol>
    <p class="lockPrizes"><span>You unlock</span> <b lang="und">${listed(prizes.map(car=>car.name))}</b></p>
    <p>You can already drive it in Multiplayer.</p>
    <button class="gold" data-act="trial${zone>=0?':'+zone:''}"><span>Time trial ${icon('go')}</span></button></section>`
}
// Juan's words for whoever finishes the full rally, and ours for the road to
// Choachí.
const feats={rally:['You completed the rally','Take a Captiva, you earned it.'],choachi:['You completed every Choachí stage','Take Peñix’s car, you earned it.'],
  circuit:['You won on the circuits','Take the Marchserati, you earned it.']}
export function prizeScreen(car,won='rally'){
  const [feat,gift]=feats[won]
  return `<section class="prize" role="status"><div><h2>Congratulations!</h2><p>${feat}</p></div>
    <footer><p>${gift}</p><strong lang="und">${car.name}</strong>
      <button class="gold" data-act="prize" data-option><span>Continue ${icon('go')}</span></button></footer></section>`
}
export const unlockedNote=prizes=>`<h3>Fast cars unlocked!</h3><p lang="und">${listed(prizes.map(car=>car.name))}</p>`
// The first button goes straight to the cars of the channel, which also stay
// with their makers.
const specialsButton=(car,cars)=>{
  const list=specialsOf(cars)
  return list.length?`<button class="specials" data-act="specials" data-option${list.some(c=>sameSpecial(c,car))?' aria-current="true"':''}><strong lang="und">${specialsName}</strong>
        ${almanejoLogo}<span lang="und">${list.map(c=>c.name).join(' · ')}</span></button>`:''
}
// The garage opens on its makers. Each one leads to a short list of cars.
export function brandScreen(car,cars){
  return `<section class="brandsPage">${header('Garage','Choose a brand')}
    <nav class="brands" aria-label="Brand">${specialsButton(car,cars)}${brandsOf(cars).map(({name,cars})=>
      `<button data-act="brand:${name}" data-option${name===brandOf(car)?' aria-current="true"':''}><strong lang="und">${name}</strong>
        ${brandLogo(name)}<span lang="und">${cars.map(modelOf).join(' · ')}</span></button>`).join('')}</nav></section>`
}
export const brandIndex=(car,cars,specials)=>specials?0:!!specialsOf(cars).length+brandsOf(cars).findIndex(brand=>brand.name===brandOf(car))
// A version of a car can carry another engine, so the garage redraws these.
export const garageStats=car=>[['Engine',car.engine],['Power',car.power],['Drive',car.layout],['Gearbox',car.gears],['With crew',car.weight]].map(([k,v])=>`<span><small>${k}</small>${v}</span>`).join('')
export function garageScreen(car,choices,angle=0,unlocks,specials=false){
  const lines=specials?specialsOf(choices):own?choices.filter(c=>brandOf(c)===brandOf(car)):choices
  const picker=choices.length>1?`<nav class="carPicker${own?' fullNames':''}" aria-label="Car">${own?`<button class="toBrands" data-act="brands" aria-keyshortcuts="B">${icon('left')}<span>Brands</span><kbd>B</kbd></button>
    <h3 lang="und">${specials?specialsName:brandOf(car)}</h3>`:''}${lines.map(c=>
    `<button data-act="model:${c.id}" aria-pressed="${c.id===car.id}"${unlocks?.locked(c)?' class="locked"':''}>${own?`<span lang="und">${specials?c.name:modelOf(c)}</span>`:c.trim}<small>${unlocks?.locked(c)?icon('lock')+' ':''}${c.power}</small></button>`).join('')}</nav>`:''
  const spec=car.livery.family?car.era+' · '+car.livery.name:car.engineCode||car.livery.name
  const views=[['Orbit',0],['Front',1],['Side',2],['Rear',3],['Rear ¾',5],...(car.estate?[['Load bay',8]]:car.pickup?[['Tailgate',8]]:[]),['Interior',4],...(car.sealed?[]:[['Engine',6]]),...(own?[]:[['Underside',7]])]
  const {frontShare,mass}=car.dynamics
  const motor=car.engineCode||(car.trim==='R100'?'Twin carburettors':'810-99')
  const share=(frontShare*100).toFixed(1),back=((1-frontShare)*100).toFixed(1)
  const paint=car.liveries?.length>1?`<nav class="liveries" aria-label="Livery">${car.liveries.map(entry=>
    `<button data-act="paint:${entry.id}" aria-label="${entry.number} ${entry.name}" title="${entry.name}" aria-pressed="${entry===car.livery}">
      ${swatch(entry)}<span>${entry.name}</span>
    </button>`).join('')}</nav>`:''
  return `<section class="garageTop">${header('Garage')}</section>${picker}
    <nav class="angles" aria-label="Garage view">${views.map(([label,i])=>`<button data-act="angle:${i}" aria-pressed="${i===angle}"${i>=4?' data-detail':''}>${label}</button>`).join('')}</nav>
    <div class="garageInfo${car.livery.family?' series':''}${car.liveries?.length>4?' fleet':''}${car.name.length>22?' long':''}"><span>${assembledInColombia(car)?'':flag(car)} <b id="entryNumber">#${car.number}</b> <span id="specName">${spec}</span></span><h2>${car.name}</h2><div class="badges">${specialBadge(car)}${assembledInColombia(car)?`<p class="assembled">${colombia}<b>Assembled in Colombia</b></p>`:''}</div>
      ${paint}
      <div class="garageStats">${garageStats(car)}</div>
    </div>
    <div class="benchInfo">
      <div class="engineReadout"><strong>${motor}</strong><span id="benchEngine">${car.engine} · ${car.power}</span>
        <div class="benchNeedle"><i id="tachBar"></i></div><b id="benchRpm">0</b> rpm
        <span><kbd>W</kbd> Rev</span></div>
      <div class="chassisReadout"><strong>Axle loads</strong>
        <span>Front &nbsp; ${share}% · ${Math.round(mass*frontShare)} kg</span>
        <span>Rear &nbsp; ${back}% · ${Math.round(mass*(1-frontShare))} kg</span>
        <span><kbd>A</kbd><kbd>D</kbd> Steer &nbsp;<kbd>S</kbd> Test suspension</span></div>
      <div class="benchPan"><kbd>←</kbd><kbd>→</kbd> Pan</div>
    </div>${unlocks?.locked(car)?lockNote(unlocks.holding(car)):''}`
}
export function pauseScreen(track,ready,v,driving=true){
  if(v?.retired)return `<section class="pane retirement">${header('Retired',v.condition.failure)}${options([
    ['restart','Restart stage','restart'],
    ...(ready?[['replay','Instant replay','movie']]:[]),['photo','Photo mode','camera'],
    ['home','Main menu','home']
  ])}</section>${inspection(v)}`
  const cost=v?serviceTime(v.condition):0
  return `<section class="pane">${header('Paused',track.name)}${options([
  ['resume','Resume','play'],['photo','Photo mode','camera'],...(ready?[['replay','Instant replay','movie']]:[]),
  ...(driving?[['recover','Recover +5 s','recover']]:[]),
  ...(cost?[['service','Service +'+cost+' s','wrench']]:[]),
  ['restart','Restart stage','restart'],
  ['settings','Settings','settings'],['home','Main menu','home']
])}</section>${v?inspection(v):''}`}
const languages={es:'Español',en:'English'}
const levels=[0,.1,.2,.3,.4,.5,.6,.7,.8,.9,1]
const qualityRow=['quality','Graphics',['minimum','low','medium','auto','high','ultra','custom']]
export const settingsRows=[
  ...(own?[['language','Language',['es','en']]]:[]),
  ...(own?[['driving','Driving style',['auto','simulation','arcade']]]:[]),
  ['transmission','Gearbox',['automatic','manual']],
  ...(phone?[['steering','Steering',['thumb','tilt','buttons']]]:[]),
  ['sensitivity','Steering sensitivity',[.7,.85,1,1.15,1.3]],
  ...(own&&!phone?[['wheel','Steering wheel & pedals']]:[]),
  ...(standalone?[]:[qualityRow,
  ['graphics','Graphics details']]),
  ['vibration','Controller vibration',[0,.35,.65,1]],
  ['shake','Camera motion',[0,.5,1]],
  ['comparison','Best run · B',['off','delta','ghost']],
  ['films','Stage movies',['both','finish','off']],
  ['volume','Master volume',levels],
  ['engineVolume','Engine & gearbox',levels],
  ['roadVolume','Tyres & suspension',levels],
  ['weatherVolume','Weather & wipers',levels],
  ...(own&&tracks.length?[['musicVolume','Music · N for next song',levels]]:[])
]
// One row per part of the picture. Changing any of them makes the preset
// Custom, starting from what was on screen.
export const graphicsRows=[
  qualityRow,
  ['resolution','Resolution',detailChoices.resolution],
  ['adaptive','Adaptive resolution',['auto','on','off']],
  ['frameLimit','Frame rate limit',['screen','60 fps','30 fps']],
  ['textures','Road & city textures · Next stage',detailChoices.textures],
  ['shadows','Shadows',detailChoices.shadows],
  ['plants','Trees & grass',detailChoices.plants],
  ['distance','Viewing distance',detailChoices.distance],
  ['reflections','Reflections & mirrors',detailChoices.reflections],
  ['effects','Rain, dust & light effects',detailChoices.effects],
  ['blur','Motion blur · Effects on High',[0,.5,1]],
  ['fps','Show FPS · I',['off','on']]
]
// The last three only matter to a wheel whose motor the game drives.
export const wheelRows=[
  ['wheelSetup','Set up wheel, pedals & buttons'],
  ['wheelHand','Assign handbrake'],
  ['wheelConnect','Turn on Force Feedback'],
  ['wheelForce','Force Feedback strength',levels],
  ['wheelRoad','Road feel & impacts',levels],
  ['wheelTurn','Wheel rotation',['270°','360°','540°','720°','900°']]
]
const subPages={graphics:['Graphics',graphicsRows],wheel:['Steering wheel',wheelRows]}
export const rowsOf=kind=>subPages[kind]?.[1]||settingsRows
export const isSettings=kind=>kind==='settings'||kind in subPages
export function settingsScreen(settings,kind='settings'){
  return `<section class="pane settingsPage">${header(subPages[kind]?.[0]||'Settings')}
    <div class="settingsRows">${rowsOf(kind).map(([name,label,values])=>!values?`<div data-option class="setting more" data-setting="${name}">
      <span>${label}</span><button aria-label="${label}" data-act="${name}">${icon('go')}</button>
    </div>`:`<div data-option class="setting" data-setting="${name}">
      <span>${label}</span>
      <button aria-label="Decrease ${label}" data-act="dec:${name}">${icon('left')}</button>
      <b>${typeof settings[name]==='number'?Math.round(100*settings[name])+'%':name==='language'?languages[settings[name]]:settings[name]}</b>
      <button aria-label="Increase ${label}" data-act="inc:${name}">${icon('right')}</button>
    </div>`).join('')}</div>
  </section>`
}
export function controlsScreen(){
  return `<section class="page guide">${header('Controls')}<table><thead><tr><th>Action</th><th>Keyboard</th><th>Gamepad</th></tr></thead><tbody>
    ${controlRows.map(row=>`<tr>${row.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}
    </tbody></table><p>Shift down from first at a stop to reverse in manual. B cycles time gap, ghost and off. G toggles hands. H hides the HUD. T opens replay, where V saves a clip. O opens photo mode. K saves a photo.</p></section>`
}
function splitTable(v,score,stagesShown){
  const times=stagesShown?score.times:score.sectors
  const compare=stagesShown?score.reference:score.previousSectors
  const boundaries=[0,...v.track.splits,v.track.length]
  const labels=stagesShown?rallyStages.map(t=>t.name):times.map((_,i)=>'Sector '+(i+1))
  const numbers=stagesShown?rallyStages.map((_,i)=>stageNumber(i)):times.map((_,i)=>distance(boundaries[i+1]-boundaries[i]))
  const ref=compare.length>0
  let sum=0
  const rows=labels.map((label,i)=>{
    const x=times[i]
    if(x===undefined)return `<tr class="upcoming"><th><span>${label}</span><small>${numbers[i]}</small></th><td>—</td><td>—</td></tr>`
    const delta=x-compare[i]
    sum+=x
    const state=delta<-.0005?'faster':delta>.0005?'slower':''
    return `<tr><th><span>${label}</span><small>${numbers[i]}</small></th>
      <td>${time(x)}</td><td class="${state}">${ref?difference(delta):time(sum)}</td></tr>`
  })
  return `<table class="splits ${stagesShown?'legs':'sectors'}">
    <thead><tr><th>${stagesShown?'Stage':'Sector'}</th><th>Time</th>
    <th>${ref?(stagesShown?'vs rally best':'vs best'):'Cumulative'}</th></tr></thead>
    <tbody>${rows.join('')}</tbody></table>`
}
function resultClock(total,previous,label,type){
  const delta=(Math.round(total*1000)-Math.round(previous*1000))/1000
  const color=delta<-.0005?'faster':delta>.0005?'slower':''
  const gap=Number.isFinite(delta)?`<b class="${color}">${difference(delta)}</b>`:''
  return `<div class="resultScore ${type}">
    <div class="resultTime">${time(total)}</div><div class="resultTag">${label}${gap}</div>
  </div>`
}
export function resultsScreen(v,full,score,idx,top){
  const more=full&&!score.complete
  const t=v.track
  const event=full?rallyName+' · ':'Time trial · '
  return `<section class="pane resultsPage">
    ${header(score.complete?'Rally complete':'Stage complete',event+stageNumber(idx)+' · '+t.name)}
    ${full?resultClock(score.total,score.target,score.rallyBest?'New rally best':'Combined time','legs'):''}
    ${resultClock(v.time,score.previous?.time,score.best?'New stage best':'Stage time','sectors')}
    <div class="scoreTables">
      ${full?splitTable(v,score,true):''}
      ${splitTable(v,score,false)}
    </div>
    ${options([more?['next',v.condition&&serviceTime(v.condition)?'Next stage · damaged':'Next stage','go']:['again',full?'Retry rally':'Retry stage','restart'],
    ['replay','Stage replay','movie'],['select','Stage select','rally'],['home','Main menu','home']])}
    <div class="finishStats">
      ${v.penalty?`<span><small>Penalties</small>+${v.penalty} <i>s</i></span>`:''}
      <span><small>Stage average</small>${(t.length*3.6/v.time).toFixed(1)} <i>km/h</i></span>
      <span><small>Top speed</small>${Math.round(top)} <i>km/h</i></span>
    </div>
    ${own?'<div id="finishBoard" hidden></div>':''}
  </section>`
}
export function loadingScreen(track,i,car){
  return `${track?`<div class="stageShots loadingShot">${photograph(track,car)}</div>`:''}<section class="loading">${badge}<h2>${track?track.name:'Garage'}</h2>
    <div class="loadingBar"></div><p role="status">${track?`Loading ${track.circuit?'the grid':stageNumber(i)} · ${km(track)} · ${surfaceName(track)}`:'Loading '+car.name}</p></section>`
}
export function errorScreen(issue,lightMode){
  const normal=['reload',lightMode?'Standard mode':'Reload game','restart']
  const light=['light',lightMode?'Retry light mode':'Start light mode','play']
  return `<section class="pane problem" role="alert">
    ${header(issue.title,issue.advice)}
    <p id="diagnosis"></p>
    ${options(lightMode?[normal,light]:[light,normal])}
  </section>`
}
