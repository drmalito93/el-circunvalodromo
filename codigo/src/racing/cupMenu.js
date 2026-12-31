import {icon,badge,finished} from '../icons.js'
import {current} from '../i18n.js'
import {time,difference} from '../timing.js'
import {distance} from '../itinerary.js'
import {bestLap,circuitOf,grid,matched} from './cup.js'
import {nameField} from '../duelMenu.js'
import {safe} from '../boardMenu.js'
import {skyOf} from './skies.js'
import {drawMinimap,runners} from './minimap.js'

export const cupName='Circuitos de Carreras'
const header=(title,sub='')=>`<header>${badge}<h2>${title}</h2>${sub?`<p>${sub}</p>`:''}</header>`
const options=rows=>`<div class="options">${rows.map(([act,name,i])=>`<button data-act="${act}" data-option><span>${icon(i)}${name}</span>${icon('go')}</button>`).join('')}</div>`
const picker=(what,label,value,own=false)=>`<div class="setting" data-option data-pick="${what}"><span>${label}</span>
    <button aria-label="Previous ${label}" data-act="cupPick:${what},-1">${icon('left')}</button>
    <b${own?' lang="und"':''}>${value}</b><button aria-label="Next ${label}" data-act="cupPick:${what},1">${icon('right')}</button></div>`
const hourName={morning:'Morning',midday:'Midday',sunset:'Sunset',night:'Night'}
const weatherName={clear:'Clear',rain:'Rain',mist:'Mist'}
const rivalName={even:'Evenly matched',same:'Same car'}
const levelName={easy:'Easy',medium:'Medium',hard:'Hard',expert:'Expert'}
export const ordinal=n=>current()==='es'?n+'.º':n+(['th','st','nd','rd'][n]??'th')
export function cupScreen({pick,car,fleet,best,done=false}){
  const circuit=circuitOf(pick),others=matched(car,fleet).map(c=>c.name)
  return `<section class="pane roamPage cupPage mapped"><div class="mapWindow"></div><div class="mapLayer"></div>${header(cupName,'Six cars on the grid')}
    ${picker('circuit','Circuit',`${done?finished+' ':''}${circuit.name}`)}
    ${picker('laps','Laps',pick.laps,true)}
    ${picker('hour','Time of day',hourName[pick.hour])}
    ${picker('weather','Weather',weatherName[pick.weather])}
    ${picker('rivals','Rivals',rivalName[pick.rivals])}
    ${picker('level','Difficulty',levelName[pick.level])}
    ${picker('car','Car',car.name,true)}
    <p class="cupFacts"><b lang="und">${distance(circuit.length)} × ${pick.laps} = ${distance(circuit.length*pick.laps)}</b>${best?`<span>Best lap</span> <b lang="und">${time(best.time)}</b> <small lang="und">${best.car}</small>`:''}</p>
    <p class="roamAbout">${pick.rivals==='same'?'Five rivals with a car like yours.':`<span>The five closest to your car:</span> <span lang="und">${others.join(', ')}.</span>`}</p>
    <p class="roamBoards"><button class="hint roamBoard" data-act="cupFriends">${icon('rally')} Race with a friend</button>
      <button class="hint roamBoard" data-act="board">${icon('board')} Lap times</button></p>
    <button class="gold" data-act="cupStart" data-option><span>To the grid ${icon('go')}</span></button></section>`
}
// The race in one line, for the screens of a race among friends.
export const cupFacts=pick=>`<span>${circuitOf(pick).name}</span> · <span>${pick.laps===1?'1 lap':pick.laps+' laps'}</span> · <span>${hourName[pick.hour]}</span> · <span>${weatherName[pick.weather]}</span> · <span>${levelName[pick.level]}</span>`
// Two people and four rivals: over the network, or on one computer.
export function cupFriendsScreen({pick,car,name,note='',busy=false,split=false}){
  return `<section class="duelsPage cupFriends">${header('Race with a friend',cupFacts(pick))}
    <div class="duelNew">${nameField(name)}
      <div class="duelModes">
        <div><h4>${icon('rally')} <span>Online</span></h4><p>Send a link. Each of you on your own computer or phone, in the same car: <b lang="und">${car.name}</b>.</p>
          <button class="gold" data-act="cupRoom" data-option${busy?' disabled':''}><span>Create live race ${icon('go')}</span></button></div>
        ${split?`<div><h4>${icon('keys')} <span>Split screen</span></h4><p>Two players on this computer, each with a car of their own.</p>
          <button class="gold" data-act="cupSplit" data-option><span>Play together ${icon('go')}</span></button></div>`:''}
      </div>
      <p class="formNote${note?' wrong':''}" role="status">${note||'Four rivals complete the grid. Circuit, laps, hour, weather and difficulty are the ones you just chose.'}</p>
      <button class="hint" data-act="cupSetup">${icon('settings')} Change race</button></div></section>`
}
export function cupPause(cup,v,ready,driving){
  const broken=!!v?.retired
  return `<section class="pane">${header(broken?'Car out of action':'Paused',broken?v.condition.failure:cup.circuit.name)}
    ${options([...(broken?[]:[['resume','Resume','play']]),['restart','Restart race','restart'],...(driving?[['recover','Return to the road','return']]:[]),
      ['photo','Photo mode','camera'],...(ready?[['replay','Instant replay','movie']]:[]),
      ['cupSetup','Change race','settings'],...(broken?[]:[['settings','Settings','settings']]),['home','Main menu','home']])}</section>`
}
const $=id=>document.getElementById(id)
export function showCupHud(cup){
  const box=$('cupHud')
  box.hidden=$('minimap').hidden=false
  delete $('minimap').turn
  box.innerHTML=`<p><b lang="und"></b><small lang="und">/${grid}</small><span>Lap</span> <strong lang="und"></strong></p><div lang="und"></div><div lang="und"></div>`
}
export const hideCupHud=()=>{$('cupHud').hidden=$('minimap').hidden=true}
const put=(el,text)=>{if(el.textContent!==text)el.textContent=text}
export function drawCupHud(cup,status,vehicle){
  const box=$('cupHud'),[ahead,behind]=box.querySelectorAll('div')
  put(box.querySelector('b'),ordinal(status.place))
  put(box.querySelector('strong'),status.lap+'/'+cup.track.laps)
  const line=(mark,other)=>other?mark+' '+other.name+(other.gap===null?'':'  '+other.gap.toFixed(1)+' s'):''
  drawMinimap($('minimap'),cup.circuit,runners(vehicle.traffic,[vehicle]))
  put(ahead,line('▲',status.ahead));put(behind,line('▼',status.behind))
}
export function cupTable(cup,rows){
  const first=rows[0].done
  return rows.map((row,i)=>{
    const laps=row.you?row.v.finished?[...row.v.splits,row.v.time]:row.v.splits:[...row.driver.laps].slice(0,cup.track.laps),best=bestLap(laps)
    const total=row.done===null?`<i class="waiting">${row.out||'on track'}</i>`:i===0?time(row.done):difference(row.done-first)
    return `<tr class="${row.you?'mine':row.person?'person':''}"><td lang="und">${ordinal(i+1)}</td><th>${row.you?'<b>You</b>':row.driver.number?`<b>Player ${row.driver.number}</b>`:`<b lang="und">${safe(row.driver.name)}</b>`} <small lang="und">${(row.you?cup.car:row.driver.car).name}</small></th>
      <td>${total}</td><td lang="und">${best?time(best):''}</td></tr>`
  }).join('')
}
export function cupEnd(cup,vehicle,rows,record,live=null){
  const place=rows.findIndex(row=>row.you)+1
  return `<section class="pane versus cupEnd">${header(place===1?'You won!':`<span>You finished</span> <span lang="und">${ordinal(place)}</span>`,`<span>${cup.circuit.name}</span> · <span>${levelName[cup.pick.level]}</span>`)}
    <div class="cupBoard"><div><table class="duelRuns"><thead><tr><td></td><td></td><td>Time</td><td>Best lap</td></tr></thead><tbody id="cupRows">${cupTable(cup,rows)}</tbody></table>
    ${!live?'':live.left?'<p class="duelWarn">Your friend left the race.</p>':live.trouble==='lost'?'<p class="duelWarn">Your friend is not answering.</p>':
      live.rivalAgain&&!live.again?'<p class="duelWarn">Your friend wants a rematch.</p>':''}
    ${record?'<p class="cupRecord">Your best lap of this circuit!</p>':''}<p id="cupNote" class="cupRecord">${cup.note??''}</p></div>
    ${live?options([...(live.rivalResult&&!live.left&&live.trouble!=='lost'?[['duelAgain',live.again?'Waiting for your friend…':'Rematch','restart']]:[]),['duelLeave','Main menu','home']]):options([['restart','Race again','restart'],['replay','Watch the replay','movie'],['board','Lap times','board'],['cupSetup','Change race','settings'],['home','Main menu','home']])}</div></section>`
}
export const skyFor=pick=>skyOf(pick.hour,pick.weather)
