import {icon,badge,flag} from './icons.js'
import {stageNumber,eventPhoto} from './itinerary.js'
import {time,difference} from './timing.js'
import {safe,refusalText} from './boardMenu.js'
import {ownRun,rivals} from './duel.js'
import {current} from './i18n.js'
import {own} from './variant.js'

// Everything about challenges that shows on screen. Names come from other
// people: escape them, and keep the dictionary away with lang.
const who=name=>`<b lang="und">${safe(name)}</b>`
const refusals={
  gone:'This challenge no longer exists.',full:'Two drivers are already in this race.',
  crowd:'This challenge is full. Start a new one.',car:'This challenge needs its own car.',
  seat:'This race belongs to other drivers.',offline:'The challenges are not answering. Check your connection.'
}
export const duelTrouble=error=>refusals[error?.code]??(['name','busy'].includes(error?.code)?refusalText(error):
  error?.status===422?'This run could not be checked, so it can’t be sent.':refusals.offline)
const header=(title,sub='')=>`<header>${badge}<h2>${title}</h2>${sub?`<p>${sub}</p>`:''}</header>`
const seconds=ms=>time(ms/1000)

export function nameField(name){
  return `<label class="duelName"><span>Your name</span><input id="duelName" maxlength="20" value="${safe(name)}" spellcheck="false" autocomplete="off"></label>`
}
function picker(what,label,value){
  return `<div class="setting" data-option data-pick="${what}"><span>${label}</span>
    <button aria-label="Previous ${what}" data-act="duelPick:${what},-1">${icon('left')}</button>
    <b>${value}</b><button aria-label="Next ${what}" data-act="duelPick:${what},1">${icon('right')}</button></div>`
}
export function duelsScreen({car,stage,name,saved,note='',busy=false,split=false}){
  return `<section class="duelsPage">
    ${header('Multiplayer','Live, against a ghost or on this screen')}
    <div class="duelNew">
      <h3>Challenge a friend</h3>
      ${picker('car','Car',car.name)}
      ${picker('stage','Stage',stage.name)}
      ${nameField(name)}
      <div class="duelModes">
        <div><h4>${icon('time')} <span>Against your ghost</span></h4>
          <p>Your friend races your transparent car whenever they can.</p>
          ${saved?`<button class="gold" data-act="duelSend" data-option${busy?' disabled':''}><span>Send my best · ${time(saved)}</span></button>
            <button class="hint" data-act="duelDrive">Drive a new run</button>`:
            `<button class="gold" data-act="duelDrive" data-option><span>Drive my run ${icon('go')}</span></button>`}</div>
        <div><h4>${icon('rally')} <span>Live</span></h4>
          <p>Both on the road at the same time.</p>
          <button class="gold" data-act="duelLive" data-option${busy?' disabled':''}><span>Create live race ${icon('go')}</span></button></div>
      </div>
      <p class="formNote${note?' wrong':''}" role="status">${note}</p>
      ${split?`<div class="splitEntry"><div><h4>Split screen</h4><p>Two players on this computer.</p></div>
        <button class="gold" data-act="split" data-option><span>Play together ${icon('go')}</span></button></div>`:''}
      ${own?`<div class="splitEntry"><div><h4 lang="und">Circuitos de Carreras</h4><p>Two friends and four rivals on a closed circuit.</p></div>
        <button class="gold" data-act="cupFriends" data-option><span>Race on a circuit ${icon('go')}</span></button></div>`:''}
    </div>
    <div class="duelMine"><h3>Your challenges</h3><div class="duelList"><p class="boardNote">Loading challenges…</p></div></div>
  </section>`
}
export function duelList(list,duels,seen){
  if(!list.length)return '<p class="boardNote">No challenges yet. They show up here with every answer.</p>'
  return list.map(duel=>{
    const stage=duels.stageOf(duel.stage),car=duels.board.carOf(duel.car),own=ownRun(duel),best=rivals(duel)[0]
    if(!stage||!car)return ''
    const fresh=rivals(duel).some(run=>run.at>seen)
    const text=!best?'Waiting for an answer':`${who(best.name)} <span>${seconds(best.ms)}</span> <i class="${best.ms<own.ms?'slower':'faster'}">${difference((own.ms-best.ms)/1000)}</i>`
    return `<button data-act="duelOpen:${duel.id}" class="duelEntry${fresh?' fresh':''}"><strong>${stage.name}</strong><small>${car.name} · ${seconds(own.ms)}</small><p>${text}</p></button>`
  }).join('')
}

const shareText=(kind,name,stage,car,ms)=>{
  const es=current()==='es'
  if(kind==='vivo')return es?`${name} te reta en vivo en El Circunvalódromo: ${stage}, en ${car}. Entra ya:`:
    `${name} challenges you to a live race in El Circunvalódromo: ${stage}, in the ${car}. Join now:`
  return es?`${name} te reta en El Circunvalódromo: ${stage}, en ${car}, en ${ms}. ¿Le ganas?`:
    `${name} challenges you in El Circunvalódromo: ${stage}, in the ${car}, in ${ms}. Can you beat it?`
}
export function shareBox(link,kind,{name,stage,car,ms}){
  const text=shareText(kind,name,stage.name,car.name,ms?seconds(ms):'')
  return `<div class="shareBox"><input class="shareLink" readonly value="${safe(link)}" aria-label="Challenge link">
    <div><a class="gold" href="https://wa.me/?text=${encodeURIComponent(text+' '+link)}" target="_blank" rel="noopener noreferrer"><span>WhatsApp</span></a>
      <button class="hint" data-act="duelCopy">Copy link</button>
      ${globalThis.navigator?.share?`<button class="hint" data-act="duelShare" data-text="${safe(text)}">Share…</button>`:''}</div></div>`
}

function table(duel,pick){
  const best=duel.runs[0].ms
  return `<table class="duelRuns"><tbody>${duel.runs.map((run,i)=>`<tr class="${run.mine?'mine':''}${pick&&run.at===pick.at&&run.ms===pick.ms?' rival':''}">
    <td>${i+1}</td><th>${who(run.name)}${run.mine?' <small>You</small>':''}</th><td>${seconds(run.ms)}</td><td>${i?difference((run.ms-best)/1000):''}</td>
    <td>${run.mine?'':`<button class="hint" data-act="duelRival:${i}">${pick&&run.at===pick.at&&run.ms===pick.ms?'Your ghost':'Race this ghost'}</button>`}</td></tr>`).join('')}</tbody></table>`
}
export function duelScreen({duel,stage,car,rival,name,link,note='',busy=false}){
  const own=ownRun(duel),host=duel.runs.find(run=>run.owner)
  const invited=!own
  return `<div class="stageShots loadingShot"><img class="stagePhoto" alt="" src="${eventPhoto(stage,car)||''}"></div>
  <section class="duelPage">
    ${header(invited?`<span lang="und">${safe((host||duel.runs[0]).name)}</span> <span>challenges you</span>`:'Challenge',`${stageNumber(duel.index)} · <span>${stage.name}</span>`)}
    <p class="duelCar">${flag(car)} <b>${car.name}</b> <span>Everyone drives this car</span></p>
    ${table(duel,rival)}
    ${invited?nameField(name):''}
    <div class="duelGo">
      ${rival?`<button class="gold" data-act="duelRace" data-option${busy?' disabled':''}><span>${invited?'Accept the challenge':'Race the ghost'} ${icon('go')}</span></button>`:''}
      ${invited?'':shareBox(link,'reto',{name:(own||host).name,stage,car,ms:(own||host).ms})}</div>
    <p class="formNote${note?' wrong':''}" role="status">${note||(invited?'You see their transparent car on the road. Try as often as you like; your best run counts.':'Send the link. Every answer shows up here for 60 days.')}</p>
  </section>`
}
export function messageScreen(title,text){
  return `<section class="pane">${header(title,text)}<div class="options"><button data-act="home" data-option><span>${icon('home')}Main menu</span>${icon('go')}</button></div></section>`
}

const seat=(name,state,set)=>`<div class="seat${set?' set':''}"><strong>${name}</strong><span>${state}</span></div>`
// `facts` names the race of a circuit, in place of the number of a stage.
export function lobbyScreen({live,stage,car,index,link,name,facts}){
  const {rival,ready,rivalReady,trouble,left}=live
  const here=rival&&!left&&trouble!=='lost'
  const problem={expired:'This challenge no longer exists.',offline:'The challenges are not answering. Check your connection.',
    version:'You two have different versions of the game. Reload the page.',lost:'Your friend is not answering.'}[trouble]
  return `<div class="stageShots loadingShot"><img class="stagePhoto" alt="" src="${eventPhoto(stage,car)||''}"></div>
  <section class="duelPage lobby">
    ${header('Live race',facts??`${stageNumber(index)} · <span>${stage.name}</span>`)}
    <p class="duelCar">${flag(car)} <b>${car.name}</b> <span>Everyone drives this car</span></p>
    <div class="seats">${seat(who(name),ready?'Ready':'Not ready yet',ready)}<i>VS</i>
      ${seat(rival?who(rival.name):'<b>Your friend</b>',left?'Left the race':here?rivalReady?'Ready':'Not ready yet':rival?'Not answering':'Waiting for them to open the link…',here&&rivalReady)}</div>
    ${!rival&&live.side==='host'?shareBox(link,'vivo',{name,stage,car}):''}
    <div class="duelGo">${rival?`<button class="gold" data-act="duelReady" data-option${here?'':' disabled'}><span>${ready?'Waiting for your friend…':'I’m ready'} ${icon('go')}</span></button>`:''}</div>
    <p class="formNote${problem?' wrong':''}" role="status">${problem||facts?'The race starts when both are ready, with four rivals ahead. You two don’t touch each other, and pausing doesn’t stop the clock.':'The race starts when both are ready. The cars don’t touch each other, and pausing doesn’t stop the clock.'}</p>
  </section>`
}
export function waitScreen(name){
  return `<section class="loading">${badge}<h2>Ready</h2><div class="loadingBar"></div>
    <p role="status">Waiting for your friend’s car…</p><p>${who(name)}</p><button class="hint" data-act="duelLeave">Leave the race</button></section>`
}
const options=rows=>`<div class="options">${rows.map(([act,name,i])=>`<button data-act="${act}" data-option><span>${icon(i)}${name}</span>${icon('go')}</button>`).join('')}</div>`
export function livePause(track,racing,circuit=false){
  return `<section class="pane">${header('Menu',track.name)}<p class="duelWarn">The race goes on. Your car is braking.</p>${options([
    ['resume','Resume','play'],...(racing?[circuit?['recover','Return to the road','return']:['recover','Recover +5 s','recover']]:[]),['duelLeave','Leave the race','home']])}</section>`
}
const how=result=>!result?'On the road…':result.out==='left'?'Left the race':result.out?'Retired':seconds(result.ms)
export function liveEnd(live,name){
  const {outcome,result,rivalResult,rival}=live,both=result?.ms&&rivalResult?.ms
  const title=outcome===null?'Waiting for your friend':outcome>0?'You won!':outcome<0?'You lost':'Level'
  const gone=live.left||live.trouble==='lost'
  return `<section class="pane versus">${header(title,live.track.name)}
    <table class="duelRuns"><tbody>
      <tr class="mine"><th>${who(name)}</th><td>${how(result)}</td><td>${both&&result.ms>rivalResult.ms?difference((result.ms-rivalResult.ms)/1000):''}</td></tr>
      <tr><th>${who(rival.name)}</th><td>${how(rivalResult)}${rivalResult?'':` <span id="rivalShare">${Math.round(live.rivalShare*100)}%</span>`}</td><td>${both&&rivalResult.ms>result.ms?difference((rivalResult.ms-result.ms)/1000):''}</td></tr>
    </tbody></table>
    ${gone&&live.left?'<p class="duelWarn">Your friend left the race.</p>':gone?'<p class="duelWarn">Your friend is not answering.</p>':live.rivalAgain&&!live.again?'<p class="duelWarn">Your friend wants a rematch.</p>':''}
    ${options([...(rivalResult&&!gone?[['duelAgain',live.again?'Waiting for your friend…':'Rematch','restart']]:[]),['duelLeave','Main menu','home']])}
  </section>`
}

// The corner of the finish screen. After a challenge it compares both runs.
// After any other stage it offers to send this one.
export function duelPanel(state){
  if(!state)return ''
  const again=state.note?`<p class="formNote wrong">${state.note}</p>`:''
  switch(state.kind){
    case 'offer':return `<div class="duelPanel"><h3>Challenge a friend</h3>${nameField(state.name)}
      <button class="gold" data-act="duelOffer"${state.busy?' disabled':''}><span>With this time · ${seconds(state.run.ms)}</span></button>${again}</div>`
    case 'made':return `<div class="duelPanel"><h3>Send the challenge</h3>${shareBox(state.link,'reto',state)}</div>`
    case 'answer':{
      const {rival,ms}=state,gap=(ms-rival.ms)/1000
      return `<div class="duelPanel"><h3>${gap<0?'You won!':gap?'Not this time':'Level'}</h3>
        <p>${who(rival.name)} <span>${seconds(rival.ms)}</span> <b class="${gap<0?'faster':gap?'slower':''}">${difference(gap)}</b></p>
        ${state.busy?'<p>Sending your run…</p>':state.note?again+'<button class="hint" data-act="duelRetry">Try again</button>':
          `<button class="hint" data-act="duelOpen:${state.id}">See the challenge</button>`}</div>`
    }
  }
  return ''
}
export function inviteScreen({room,stage,car,index,name,note='',busy=false,facts}){
  return `<div class="stageShots loadingShot"><img class="stagePhoto" alt="" src="${eventPhoto(stage,car)||''}"></div>
  <section class="duelPage">
    ${header(`<span lang="und">${safe(room.host.name)}</span> <span>challenges you live</span>`,facts??`${stageNumber(index)} · <span>${stage.name}</span>`)}
    <p class="duelCar">${flag(car)} <b>${car.name}</b> <span>Everyone drives this car</span></p>
    ${nameField(name)}
    <div class="duelGo"><button class="gold" data-act="duelJoin" data-option${busy?' disabled':''}><span>Join the race ${icon('go')}</span></button></div>
    <p class="formNote${note?' wrong':''}" role="status">${note||'Your browsers connect directly, so each one learns the other’s internet address.'}</p>
  </section>`
}
export const openingScreen=()=>`<section class="loading">${badge}<h2>Challenge</h2><div class="loadingBar"></div><p role="status">Opening the challenge…</p></section>`
