import {own} from './variant.js'

// Phones and tablets. A stage at desktop detail needs about 2 GB, and mobile
// browsers close the page long before that. ?phone=1 tries this on a computer.
const query=new URLSearchParams(globalThis.location?.search||''),asked=query.get('phone')
// The browser inside a headset, without a computer. ?headset=1 tries it on one.
export const standalone=own&&(query.get('headset')?query.get('headset')==='1':
  /OculusBrowser|PicoBrowser|\bVR\b/.test(globalThis.navigator?.userAgent||''))
export const phone=own&&!standalone&&(asked?asked==='1':
  !!globalThis.matchMedia?.('(hover: none) and (pointer: coarse)').matches)
// Both have the memory of a phone. Only a phone has its touch controls.
export const pocket=phone||standalone

// A page that the browser closed while it loaded a stage comes back a step
// lighter: smaller pictures and fewer trees. It also says how far it got,
// because a phone shows no error of its own.
// Version 2: what closed the page before then was pictures opened all at once.
const key='dr.v1.loading',lighter='dr.v2.spare'
const storage=action=>{try{return action(localStorage)}catch{return null}}
export let spare=false,stopped=null
if(pocket){
  stopped=storage(s=>s.getItem(key))
  if(stopped)storage(s=>s.setItem(lighter,'1'))
  storage(s=>s.removeItem(key))
  spare=storage(s=>s.getItem(lighter))==='1'
}
export const loadingStep=step=>{
  if(pocket)storage(s=>step?s.setItem(key,step):s.removeItem(key))
}
// A reload or a new address is no failure. A closed page sends no event.
if(pocket)globalThis.addEventListener?.('pagehide',()=>loadingStep(null))
// Three.js shrinks any larger picture to this side as it uploads it.
export const largestPicture=()=>spare?512:1024
