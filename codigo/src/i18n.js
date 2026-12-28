import {own} from './variant.js'
import {phrases,forms} from './spanish.js'
// The interface is written in English. Text passes through here on its way
// to the page, so menus, HUD and messages share one Spanish dictionary.
// Only El Circunvalódromo offers a choice, and it starts in Spanish.
const storage='dr.v1.settings'
function stored(){
  try{return JSON.parse(localStorage.getItem(storage))?.language}catch{return undefined}
}
let language=own&&stored()!=='en'?'es':'en'
export const current=()=>language

const known=new Map()
const separators=/(\s*(?:\u00a0|\s)[·•/](?:\u00a0|\s)\s*|\s{3,}|\u00a0+)/
function lookup(text){
  if(!text)return text
  const direct=phrases[text]
  if(direct!==undefined)return direct
  for(const [pattern,replacement] of forms){
    const m=pattern.exec(text)
    if(m)return typeof replacement==='function'?replacement(m,say):text.replace(pattern,replacement)
  }
}
export function say(text){
  if(language==='en'||typeof text!=='string'||!/[A-Za-z]/.test(text))return text
  if(known.has(text))return known.get(text)
  const [,before,body,after]=/^(\s*)([^]*?)(\s*)$/.exec(text)
  let out=phrases[body]
  if(out===undefined){
    const parts=/^(?:Decrease|Increase) /.test(body)?[body]:body.split(separators)
    out=parts.map((part,i)=>i%2?part:lookup(part)??part).join('')
  }
  out=before+out+after
  // Clock readings change every frame. They never reach this cache.
  if(known.size>4000)known.clear()
  known.set(text,out)
  return out
}

const attributes=['aria-label','title','aria-valuetext']
const sources=new WeakMap()
function put(node,key,value,write){
  let entry=sources.get(node)
  if(!entry)sources.set(node,entry={})
  const old=entry[key]
  const source=old&&old.shown===value?old.source:value
  const shown=say(source)
  entry[key]={source,shown}
  if(shown!==value)write(shown)
}
// Marked passages are already written in their own language. A printed
// Shift key keeps its name, unlike the gear change of the same name.
const skip=({parentElement:p,data})=>!p||p.closest('[lang]:not(html),script,style')||p.tagName==='KBD'&&data==='Shift'
function visit(node){
  if(node.nodeType===3){
    if(!skip(node))put(node,'text',node.data,v=>{node.data=v})
    return
  }
  if(node.nodeType!==1||node.matches('script,style,[lang]:not(html)'))return
  for(const name of attributes)if(node.hasAttribute(name))
    put(node,name,node.getAttribute(name),v=>node.setAttribute(name,v))
  for(const child of node.childNodes)visit(child)
}
export function setLanguage(value){
  language=own&&value!=='en'?'es':'en'
  known.clear()
  document.documentElement.lang=language
  visit(document.body)
}
if(own&&typeof document!=='undefined'&&typeof MutationObserver!=='undefined'){
  setLanguage(language)
  new MutationObserver(changes=>{
    for(const {type,target,addedNodes,attributeName} of changes){
      if(type==='childList')addedNodes.forEach(visit)
      else if(type==='characterData')visit(target)
      else if(attributeName&&!target.closest('[lang]:not(html)'))
        put(target,attributeName,target.getAttribute(attributeName),v=>target.setAttribute(attributeName,v))
    }
  }).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attributes})
}
