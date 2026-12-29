import {icon,badge} from './icons.js'
import {stageNumber} from './itinerary.js'
import {time,difference} from './timing.js'
import {current} from './i18n.js'
import {score,kmh,trapName} from './roamMenu.js'
import {openRoads,boardName} from './roads.js'

const home='juego.almanejo.com'
const escapes={'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}
// Nicknames come from other people. Always escape them, and mark them with
// lang so the dictionary leaves them alone.
export const safe=text=>String(text).replace(/[&<>"']/g,c=>escapes[c])
const handle=x=>x?`<a href="https://x.com/${encodeURIComponent(x)}" target="_blank" rel="noopener noreferrer nofollow ugc" lang="und">@${safe(x)}</a>`:''
const day=at=>new Date(at).toLocaleDateString(current()==='es'?'es-CO':'en-GB',{day:'numeric',month:'short',year:'numeric'})
// What a table compares: the clock of a stage, or the points of NO VECI.
const clock={key:'ms',head:'Time',show:r=>time(r.ms/1000),gap:(r,best)=>difference((r.ms-best.ms)/1000),
  none:'No times yet. Set the first one.',own:'Your times on this computer',undriven:'No time yet',
  absent:'No time on this board yet',join:'Finish a stage to join the board.',loading:'Loading times…',
  publish:'Publish my time',notice:'Everyone sees your nickname, X user, car, time and date. Nobody checks X users.',pending:board=>board.pending()}
const tally={key:'points',head:'Points',show:r=>score(r.points),gap:(r,best)=>'−'+score(best.points-r.points),
  none:'No scores yet. Set the first one.',own:'Your scores on this computer',undriven:'No score yet',
  absent:'No score on this board yet',join:'Score 100 points in NO VECI to join the board.',loading:'Loading scores…',
  publish:'Publish my score',notice:'Everyone sees your nickname, X user, car, points and date. Nobody checks X users.',pending:board=>board.pendingScores()}
const bound={south:'Southbound',north:'Northbound'}
const radar={key:'speed',head:'Speed',show:r=>`<span lang="und">${kmh(r.speed)} km/h</span> <small>${bound[r.way]}</small>`,
  gap:(r,best)=>`<span lang="und">−${kmh(best.speed-r.speed)}</span>`,
  none:'Nobody has gone past the cameras yet. Be the first one.',own:'Your speeds on this computer',undriven:'No speed yet',
  absent:'No speed on this board yet',join:'Go past a speed camera on the long Chapinero straight, in NO VECI or Free Roam, to join the board.',loading:'Loading speeds…',
  publish:'Publish my speed',notice:'Everyone sees your nickname, X user, car, speed and date. Nobody checks X users.',pending:board=>board.pendingReadings()}
const measures={hesi:tally,traps:radar,stage:clock}
export const measure=kind=>measures[kind]
// Every table, in the order of the list: Juan wants NO VECI and the
// Valientes before the stages.
export const boardList=stages=>[...openRoads(stages).map(road=>({kind:'hesi',road,name:boardName[road]})),{kind:'traps',name:trapName},
  ...stages.map((stage,i)=>({kind:'stage',name:stage.name,stage,number:stageNumber(i)}))]
const refusals={
  taken:'That nickname is taken. Try another one.',
  name:'Use 2 to 20 letters or numbers.',
  x:'That X user doesn’t look right.',
  offline:'The leaderboards are not answering. Your time is saved here and goes up later.',
  busy:'Too many runs at once. Try again in a few minutes.'
}
export const refusalText=error=>refusals[error?.code]??(error?.status===422?
  'This run could not be checked, so it stays off the board.':refusals.offline)

// Short and exact, to read out when somebody reports it.
export const refusalMark=error=>error?.status===422?[error.code,...(error.s>0?[`km ${(error.s/1000).toFixed(2)}`]:[])].join(' · '):''

export function pilotForm(pilot,{note='',edit=false,by=clock}={}){
  return `<form class="pilotForm" autocomplete="off">
    <label><span>Nickname</span><input name="name" maxlength="20" required value="${safe(pilot.name)}" spellcheck="false"></label>
    <label><span>X user · Optional</span><input name="x" maxlength="60" value="${safe(pilot.x&&'@'+pilot.x)}" spellcheck="false" autocapitalize="none"></label>
    <button class="gold" type="submit"><span>${edit?'Save':by.publish}</span></button>
    ${edit?'<button type="button" class="hint" data-act="pilotEdit">Cancel</button>':''}
    <p class="formNote" role="status">${note||by.notice}</p>
  </form>`
}

// Everybody together, the best run of each car, or the table of one car.
export function boardTabs(car,way=null){
  const one=car&&car!=='each'
  return `<nav aria-label="Leaderboards"><button data-act="boardCar:all" aria-pressed="${!car}">Overall</button>
      <button data-act="boardCar:each" aria-pressed="${!!car}">By car</button></nav>
    ${way===null?'':`<nav class="boardWays" aria-label="Speed camera">${[['','Both ways'],['south','Southbound'],['north','Northbound']].map(([w,name])=>
      `<button data-act="boardWay:${w}" aria-pressed="${way===w}">${name}</button>`).join('')}</nav>`}
    ${one?`<span><button data-act="boardCar:-1" aria-label="Previous car">${icon('left')}</button>
      <b>${car.name}</b><button data-act="boardCar:1" aria-label="Next car">${icon('right')}</button></span>`:''}`
}
// One line per car, fastest first. Each opens its own table.
export function carRows(rows,board,by=clock){
  const driven=rows.map(r=>({...r,model:board.carOf(r.car)})).filter(r=>r.model),{id}=board.pilot
  const rest=board.cars.filter(car=>!driven.some(r=>r.model===car))
  const open=car=>`<button data-act="boardCar:${car.id}">${car.name}${icon('right')}</button>`
  return `<table class="boardCars"><thead><tr><th>#</th><th>Car</th><th class="boardModel">Driver</th><th>${by.head}</th><th class="boardGap">Gap</th></tr></thead><tbody>${
    driven.map((r,i)=>`<tr${r.id===id?' class="mine"':''}><td>${i+1}</td><th>${open(r.model)}</th>
      <td class="boardModel"><b lang="und">${safe(r.name)}</b> ${handle(r.x)}</td><td>${by.show(r)}</td>
      <td class="boardGap">${i?by.gap(r,driven[0]):''}</td></tr>`).join('')}${
    rest.map(car=>`<tr class="undriven"><td></td><th>${open(car)}</th><td class="boardModel">${by.undriven}</td><td></td><td class="boardGap"></td></tr>`).join('')}</tbody></table>`
}

export function boardScreen(stages,index,car,way){
  return `<section class="boardPage">
    <header>${badge}<h2>Leaderboards</h2></header>
    <nav class="boardStages" aria-label="Choose a stage">${boardList(stages).map(({kind,name,number},i)=>
      `<button data-act="boardStage:${i}" data-option><small>${number??icon(kind==='traps'?'camera':'road')}</small><span${number?'':' lang="und"'}>${name}</span></button>`).join('')}</nav>
    <div class="boardTable">
      <div class="boardCar">${boardTabs(car,way)}</div>
      <div class="boardRows" tabindex="0"><p class="boardNote">Loading times…</p></div>
      <div class="boardMine"></div>
    </div>
  </section>`
}
function row(entry,place,best,name,mine,by){
  return `<tr${mine?' class="mine"':''}><td>${place}</td><th>${name}</th><td class="boardModel">${entry.model}</td>
    <td>${by.show(entry)}</td><td class="boardGap">${entry[by.key]===best[by.key]?'':by.gap(entry,best)}</td>
    ${entry.at?`<td class="boardDay" lang="${current()}">${day(entry.at)}</td>`:''}</tr>`
}
const heading=(who,date,by)=>`<thead><tr><th>#</th><th>${who}</th><th class="boardModel">${who==='Car'?'':'Car'}</th><th>${by.head}</th><th class="boardGap">Gap</th>${date?'<th class="boardDay">Date</th>':''}</tr></thead>`
export function boardRows(rows,board,by=clock){
  if(!rows.length)return `<p class="boardNote">${by.none}</p>`
  const {id}=board.pilot,best=rows[0]
  return `<table>${heading('Driver',true,by)}<tbody>${rows.map((r,i)=>
    row({...r,model:board.carOf(r.car)?.name??''},i+1,best,`<b lang="und">${safe(r.name)}</b> ${handle(r.x)}`,r.id===id,by)).join('')}</tbody></table>`
}
export function localRows(rows,board,by=clock){
  const away=globalThis.location?.hostname===home
  const note=away?'The leaderboards are not answering right now.':`Online times live at <a href="https://${home}" target="_blank" rel="noopener noreferrer" lang="und">${home}</a>`
  return `<p class="boardNote">${note}</p>${rows.length?`<h3>${by.own}</h3>
    <table>${heading('Car',false,by)}<tbody>${rows.map((r,i)=>row({...r,model:''},i+1,rows[0],`<b>${board.carOf(r.car).name}</b>`,false,by)).join('')}</tbody></table>`:''}`
}
export function boardMine(board,mine,{editing=false,note='',sure=false}={},by=clock){
  const {pilot}=board
  if(editing)return pilotForm(pilot,{note,edit:true})
  if(!pilot.id)return by.pending(board).length?pilotForm(pilot,{note,by}):`<p class="boardNote">${by.join}</p>`
  return `<p><b lang="und">${safe(pilot.name)}</b> ${handle(pilot.x)}
      <span>${mine?`Place ${mine.place} · ${by.show(mine)}`:by.absent}</span></p>
    <button class="hint" data-act="pilotEdit">Edit</button>
    <button class="hint" data-act="pilotForget">${sure?'Press again to delete everything':'Delete my times'}</button>`
}

// The corner of the finish screen: sign up once, then see the new place.
export function finishBoard(state,board){
  const button='<button class="hint" data-act="board">See the board</button>'
  switch(state?.kind){
    case 'join':return `<h3>${state.place?`This time would be place ${state.place}`:'Join the leaderboards'}</h3>${pilotForm(board.pilot,{note:state.note})}`
    case 'sending':return '<h3>Publishing your time…</h3>'
    case 'placed':{
      const {all,car}=state.answer
      return `<h3>Place ${all.place} overall</h3><p>${car?`<span>${state.model}</span> · <span>Place ${car.place}</span>`:''}</p>${button}`
    }
    case 'problem':return `<h3>Leaderboards</h3><p><span>${state.note}</span>${state.mark?` <small lang="und">(${safe(state.mark)})</small>`:''}</p>${button}`
  }
  return ''
}
