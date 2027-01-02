import {safe} from './boardMenu.js'

// A nickname without a keyboard: the letters stand in rows of ten, and the
// stick of a controller walks over them.
export const columns=10
const letters=[...'1234567890QWERTYUIOPASDFGHJKLÑZXCVBNM_-.']
export const keys=[...letters.map(key=>['type:'+key,key]),['space','Space'],['erase','Erase'],['send','Publish']]
const last=letters.length
// The last row has three wide keys.
const spans=[4,3,3]
export const longest=20
export function typeKey(text,act){
  if(act==='erase')return [...text].slice(0,-1).join('')
  const more=act==='space'?' ':act.slice(5)
  if([...text].length>=longest||act==='space'&&(!text||text.endsWith(' ')))return text
  // Names look better in small letters after the first one.
  return text+(/(^|[ _.-])$/.test(text)?more:more.toLowerCase())
}
export function stepKey(at,code){
  const wide=at-last
  if(code==='ArrowLeft'||code==='ArrowRight'){
    const step=code==='ArrowRight'?1:-1
    if(wide>=0)return last+(wide+step+3)%3
    const row=Math.floor(at/columns)*columns
    return row+(at-row+step+columns)%columns
  }
  if(wide>=0)return code==='ArrowUp'?last-columns+[1,5,8][wide]:[1,5,8][wide]
  const next=at+(code==='ArrowDown'?columns:-columns)
  if(next>=0&&next<last)return next
  const column=at%columns
  return last+(column<spans[0]?0:column<spans[0]+spans[1]?1:2)
}
export const nameScreen=(text,note,title)=>`<section class="page vrName">
  <header><h2>Nickname</h2><p>${title}</p></header>
  <b class="typed" lang="und">${safe(text)}</b>
  <div>${keys.map(([act,name])=>`<button data-act="vrKey:${safe(act)}" data-option${act.startsWith('type')?' lang="und"':''}><span>${safe(name)}</span></button>`).join('')}</div>
  <p class="formNote">${note}</p></section>`
// Where each key goes, in tenths of the width.
export const keyPlace=i=>i<last?{x:i%columns,y:Math.floor(i/columns),wide:1}:
  {x:[0,4,7][i-last],y:last/columns,wide:spans[i-last]}
