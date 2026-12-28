// Shared by the leaderboards and the challenges.
export class Refusal extends Error{
  constructor(status,code){super(code);this.status=status}
}
export function cleanName(text){
  if(typeof text!=='string')return ''
  const name=text.normalize('NFC').replace(/[\p{C}\p{Zl}\p{Zp}]/gu,'').replace(/\s+/g,' ').trim()
  return /^[\p{L}\p{N}][\p{L}\p{M}\p{N} ._'’-]*$/u.test(name)&&name.length>=2&&name.length<=20?name:''
}
export async function hash(token){
  if(typeof token!=='string'||!/^[0-9a-f]{32}$/.test(token))throw new Refusal(400,'token')
  const sum=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token))
  return Array.from(new Uint8Array(sum),b=>b.toString(16).padStart(2,'0')).join('')
}
