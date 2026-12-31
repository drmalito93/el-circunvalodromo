import {drawMinimap,runners} from './racing/minimap.js'
import {icon,badge} from './icons.js'
import {time,difference} from './timing.js'
import {current} from './i18n.js'
import {clamp,paceNotes} from './stages.js'
import {warning} from './damage.js'
import {setText,noteHTML} from './hud.js'
import {cupFacts,cupTable,ordinal as placeName} from './racing/cupMenu.js'

const header=(title,sub='')=>`<header>${badge}<h2>${title}</h2>${sub?`<p>${sub}</p>`:''}</header>`
const options=rows=>`<div class="options">${rows.map(([act,name,i])=>`<button data-act="${act}" data-option><span>${icon(i)}${name}</span>${icon('go')}</button>`).join('')}</div>`
export const driverName=i=>'Player '+(i+1)
const seatName=seat=>({left:'Keyboard, left half',right:'Keyboard, right half',keys:'Whole keyboard'})[seat]??'Gamepad '+(+seat.slice(3)+1)
const legends={
  left:[['W S','Accelerate, brake'],['A D','Steer'],['Space','Handbrake'],['Q E','Shift'],['C','View'],['R','Recover']],
  right:[['↑ ↓','Accelerate, brake'],['← →','Steer'],['Enter','Handbrake'],[', .','Shift'],['K','View'],['Backspace','Recover']],
  pad:[['RT LT','Accelerate, brake'],['Left stick','Steer'],['A','Handbrake'],['LB RB','Shift'],['X','View'],['Y','Recover']]
}
function legend(seat){
  const rows=legends[seat]??(seat==='keys'?legends.left:legends.pad)
  return `<p class="seatKeys">${rows.map(([key,what])=>`<span><kbd>${key}</kbd> <span>${what}</span></span>`).join('')}</p>`
}
function picker(what,label,value,own=false){
  return `<div class="setting" data-option data-pick="${what}"><span>${label}</span>
    <button aria-label="Previous ${label}" data-act="splitPick:${what},-1">${icon('left')}</button>
    <b${own?' lang="und"':''}>${value}</b><button aria-label="Next ${label}" data-act="splitPick:${what},1">${icon('right')}</button></div>`
}
export function splitScreen({stage,stacked,cars,seats,race=null}){
  return `<section class="splitPage">
    ${header('Split screen',race?cupFacts(race):'Two players on this computer')}
    <div class="splitStage">${race?'':picker('stage','Stage',stage.name)}${picker('layout','Screen',stacked?'Top and bottom':'Side by side')}</div>
    ${cars.map((car,i)=>`<div class="splitDriver p${i+1}"><h3>${driverName(i)}</h3>
      ${picker('car'+i,'Car',car.name)}
      ${picker('paint'+i,'Livery',car.livery.name)}
      ${picker('seat'+i,'Controls',seatName(seats[i]))}
      ${legend(seats[i])}</div>`).join('')}
    <div class="splitGo"><button class="gold" data-act="splitStart" data-option><span>${race?'To the grid':'Start stage'} ${icon('go')}</span></button>
      <p class="formNote">Press a button on a gamepad to see it here. The cars don’t touch each other, and these times don’t go to the leaderboard.</p></div>
  </section>`
}
export function splitPause(track,racing,circuit=false){
  return `<section class="pane">${header('Paused',track.name)}${options([['splitResume','Resume','play'],['splitAgain',circuit?'Restart race':'Restart stage','restart'],
    ...(racing?[['splitEnd','End the race','check']]:[]),['splitSetup','Change cars','settings'],['home','Main menu','home']])}</section>`
}
const how=result=>result?.time?time(result.time):result?.out
export function splitEnd(race){
  const {lanes,winner,wins,track,cup,field}=race,best=Math.min(...lanes.map(lane=>lane.result?.time??Infinity))
  if(cup){
    const rows=field.standings(),first=winner!==null&&rows[0].driver.number===winner+1
    return `<section class="pane versus cupEnd">${header(winner===null?lanes.some(lane=>lane.result?.time)?'Level':'Nobody finished':driverName(winner)+(first?' wins!':' finished ahead'),`<span>${cup.circuit.name}</span>`)}
      <div class="cupBoard"><div><table class="duelRuns"><thead><tr><td></td><td></td><td>Time</td><td>Best lap</td></tr></thead><tbody id="cupRows">${cupTable(cup,rows)}</tbody></table>
      ${wins[0]+wins[1]>1?`<p class="splitScore"><span>Races won</span> <b>${wins.join(' – ')}</b></p>`:''}</div>
      ${options([['splitAgain','Rematch','restart'],['splitSetup','Change cars','settings'],['home','Main menu','home']])}</div></section>`
  }
  return `<section class="pane versus">${header(winner===null?lanes.some(lane=>lane.result?.time)?'Level':'Nobody finished':driverName(winner)+' wins!',track.name)}
    <table class="duelRuns"><tbody>${lanes.map(({result,car},i)=>`<tr class="${winner===i?'mine':''}"><th><b>${driverName(i)}</b> <small lang="und">${car.name}</small></th>
      <td>${how(result)}</td><td>${result?.time>best?difference(result.time-best):''}</td></tr>`).join('')}</tbody></table>
    ${wins[0]+wins[1]>1?`<p class="splitScore"><span>Races won</span> <b>${wins.join(' – ')}</b></p>`:''}
    ${options([['splitAgain','Rematch','restart'],['splitSetup','Change cars','settings'],['home','Main menu','home']])}</section>`
}

const $map=root=>{
  const canvas=document.createElement('canvas')
  canvas.className='halfMap';canvas.setAttribute('aria-hidden','true')
  root.append(canvas)
  return canvas
}
// A small set of instruments for each half.
const ordinal=()=>current()==='es'?['1.º','2.º']:['1st','2nd']
export class SplitHud{
  constructor(root,race,stacked){
    this.race=race
    root.className=stacked?'stacked':'beside'
    root.innerHTML=race.lanes.map((lane,i)=>`<section class="half p${i+1}">
      <div class="halfTime"><b>${driverName(i)}</b><strong></strong><em><i lang="und"></i> <span></span></em></div>
      <div class="halfPace"></div>
      <div class="halfDial"><small></small><div class="halfTach"><i></i></div><p><b></b><strong></strong><small>km/h</small></p></div>
      <div class="halfWay"><i></i><i></i></div>
      <div class="halfNote" role="status"></div><div class="halfCue"></div></section>`).join('')
    this.parts=[...root.children].map(half=>{
      const q=s=>half.querySelector(s)
      return {half,time:q('.halfTime strong'),place:q('.halfTime em i'),gap:q('.halfTime em span'),pace:q('.halfPace'),fault:q('.halfDial>small'),
        rev:q('.halfTach i'),gear:q('.halfDial p b'),speed:q('.halfDial p strong'),way:q('.halfWay').children,note:q('.halfNote'),cue:q('.halfCue')}
    })
  }
  // One map for both, on the line between the halves.
  minimap(){
    const {race}=this
    if(!race.field)return
    this.map??=$map(this.parts[0].half.parentNode)
    drawMinimap(this.map,race.cup.circuit,runners(race.field,race.lanes.map(lane=>lane.vehicle)),{still:true})
  }
  cue(text,go=false){
    for(const {cue} of this.parts){setText(cue,text);cue.classList.toggle('green',go)}
  }
  draw(){
    const {race}=this,{length}=race.track
    this.minimap()
    const rows=race.field?.standings(),laps=race.track.laps
    race.lanes.forEach((lane,i)=>{
      const p=this.parts[i],{vehicle:v,result}=lane,gap=race.racing?race.gap(i):null
      setText(p.time,time(v.time))
      const shown=gap!==null&&(race.lanes[0].vehicle.s>5||race.lanes[1].vehicle.s>5)
      const text=shown?difference(gap,1):''
      p.place.textContent=shown?ordinal()[gap<=0?0:1]:''
      setText(p.gap,text)
      p.gap.className=gap<=0?'faster':'slower'
      if(rows){
        // Among all six, and the lap in place of the gap.
        setText(p.place,placeName(rows.findIndex(row=>row.v===v)+1))
        setText(p.gap,`Lap ${clamp(1+Math.floor(v.s/race.cup.circuit.length),1,laps)}/${laps}`)
        p.gap.className=''
      }
      setText(p.speed,Math.round(v.speed));setText(p.gear,v.gear===-1?'R':v.spec.hybrid?'D':v.gear)
      const rev=v.rpm/v.spec.redline
      p.rev.style.width=Math.min(100,rev*100)+'%';p.rev.style.backgroundColor=rev>.89?'#ff513c':'var(--gold)'
      setText(p.fault,warning(v.condition))
      ;[v,race.lanes[1-i].vehicle].forEach((car,j)=>{p.way[1-j].style.left=100*clamp(car.s/length,0,1)+'%'})
      const [note]=result?[]:paceNotes(v.track,v.s,Math.max(0,v.u)),key=note?.s??-1
      if(p.key!==key){p.key=key;p.pace.innerHTML=note?noteHTML(note):''}
      if(note)setText(p.pace.firstElementChild.lastElementChild,v.s>=note.s-4?'Now':Math.ceil((note.s-v.s)/5)*5+' m')
      const done=result?.time?'Finished   ·   '+time(result.time):result?.out??lane.note
      setText(p.note,done)
      p.half.classList.toggle('done',!!result)
    })
  }
}
