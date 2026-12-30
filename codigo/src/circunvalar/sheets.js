import {sheets as avenue} from './pista.js'
import {layers} from './cerros.js'

// The hills add layers of their own after the avenue's, starting on a new
// page of each sheet. The gap in between stays empty.
export const sheets=Object.fromEntries(Object.entries(avenue).map(([k,names])=>{
  if(!layers[k])return [k,names]
  const all=[...names]
  layers[k].names.forEach((name,i)=>all[layers[k].from+i]=name)
  return [k,Array.from(all,name=>name??'')]
}))
// Everything a car is meant to drive on.
export const carriageway=name=>/^(asfalto|destapado|grava$|roca_via|cemento_|losa_)/.test(name)
