import {own} from './variant.js'
import {icon} from './icons.js'

// Safari on iPhone gives full screen to videos only. A page opened from the
// Home Screen has no browser bars, so there the fullscreen button explains
// how to put the game on it. Only Apple's browsers have navigator.standalone.
const page=globalThis.navigator
export const fromHomeScreen=page?.standalone===true
export const needsHomeScreen=own&&page?.standalone===false&&!globalThis.document?.fullscreenEnabled

// The game on the Home Screen starts with empty storage. The address it is
// saved with carries the driver's progress in the part after #, which never
// leaves the phone. Lines for the ghosts are too long to go along.
const prefix='dr.v1.',mark='#progreso=',moved=prefix+'moved'
const travels=key=>/^(?:settings|pilot|sent|refused|unlocked|finished|split|duelName|duelsSeen|times\..+)$/.test(key)
export function packProgress(storage){
  const progress={}
  for(let i=0;i<storage.length;i++){
    const key=storage.key(i)
    if(!key.startsWith(prefix)||!travels(key.slice(prefix.length)))continue
    try{progress[key.slice(prefix.length)]=JSON.parse(storage.getItem(key))}catch{}
  }
  const bytes=new TextEncoder().encode(JSON.stringify(progress))
  return mark+btoa(Array.from(bytes,b=>String.fromCharCode(b)).join('')).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
}
// Only the first time: the icon keeps its old address for good.
export function unpackProgress(hash,storage){
  if(!hash.startsWith(mark)||storage.getItem(moved))return false
  let progress
  try{
    const text=atob(hash.slice(mark.length).replaceAll('-','+').replaceAll('_','/'))
    progress=JSON.parse(new TextDecoder().decode(Uint8Array.from(text,c=>c.charCodeAt(0))))
  }catch{return false}
  storage.setItem(moved,'1')
  for(const [key,value] of Object.entries(progress||{}))
    if(travels(key)&&value&&typeof value==='object'&&storage.getItem(prefix+key)===null)storage.setItem(prefix+key,JSON.stringify(value))
  return true
}
const setHash=hash=>history.replaceState(null,'',location.pathname+location.search+hash)
// This runs before any other module reads the storage.
if(own&&globalThis.location?.hash?.startsWith(mark)){
  try{if(fromHomeScreen)unpackProgress(location.hash,localStorage)}catch{}
  setHash('')
}

const steps=[['share','Tap Share. If you don’t see it, look under the three dots.'],
  ['plus','Choose “Add to Home Screen”.'],
  ['check','If “Open as Web App” appears, leave it on. Tap “Add”.'],
  ['full','Open the game from its new icon.']]
export const homeScreenPanel=()=>`<div><h2 id="homeScreenTitle">Play in full screen</h2>
  <p>On iPhone, the browser bars only go away when you open the game from the Home Screen.</p>
  <ol>${steps.map(([name,text])=>`<li>${icon(name)}<span>${text}</span></li>`).join('')}</ol>
  <p>Your times, your leaderboard name and your unlocked cars go along.</p>
  <button type="button">Got it</button></div>`
let cleaning
export function showHomeScreenPanel(panel){
  panel.innerHTML=homeScreenPanel()
  panel.hidden=false
  try{setHash(packProgress(localStorage))}catch{}
  clearTimeout(cleaning)
  // Whoever closes the panel first and shares afterwards still takes the
  // progress. Then the address goes back to normal, fit to send to a friend.
  panel.querySelector('button').onclick=()=>{panel.hidden=true;cleaning=setTimeout(setHash,120000,'')}
}
