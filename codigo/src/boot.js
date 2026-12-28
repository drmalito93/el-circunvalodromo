// Distinguish an unavailable API from losing an existing context, and
// from errors after WebGL has successfully started. No device fingerprinting.
export function graphicsContext(canvas,light=false){
  // Smooth leaf edges leave partial alpha in the picture. An opaque canvas
  // keeps the page behind it, with its cover photo, from showing through.
  const reduced={alpha:false,antialias:false,powerPreference:'default'}
  const preferences=light?[reduced]:[{alpha:false,antialias:true,powerPreference:'high-performance'},reduced]
  let failure
  for(const attributes of preferences){
    try{
      const context=canvas.getContext('webgl2',attributes)
      if(!context)continue
      if(context.isContextLost())throw Object.assign(Error('Context lost'),{phase:'lost'})
      return context
    }catch(error){
      if(error.phase==='lost')throw error
      failure=error
    }
  }
  throw Object.assign(Error('WebGL 2 did not start',{cause:failure}),{phase:'webgl'})
}

const messages={
  webgl:['WebGL 2 unavailable','Try light mode. If it still fails, close other 3D tabs and restart your browser.'],
  lost:['Graphics interrupted','The browser stopped drawing the game. Try light mode to use less graphics memory.'],
  render:['Renderer failed','The 3D renderer could not start. Try light mode or reload the game.'],
  car:['Car failed to load','The selected car could not be prepared. Light mode starts with the original 1300.'],
  lighting:['Lighting failed','The environment map could not be loaded. Light mode uses simpler lighting.'],
  title:['Title scene failed','The roadside scene could not be prepared. Light mode starts in the studio.'],
  stage:['Stage failed to load','The stage could not be prepared. Reload the game or try light mode.'],
  garage:['Garage failed to load','The workshop could not be prepared. Try the simpler studio in light mode.'],
  texture:['Texture failed to load','An image could not be decoded. Reload the game or try light mode.'],
  file:['File unavailable','A game file could not be read. Reload the page, or reopen a complete copy of the game.'],
  frame:['Drawing interrupted','An error stopped the picture. Reload the game or try light mode.']
}

export function failureInfo(error,source,offline=false){
  const detail=String(error?.message||error?.name||'').slice(0,148)
    .split(/(?:data:|file:|blob:|https?:|\/Users\/)/i)[0].replace(/[\x00-\x1f]/g,' ').trim().slice(0,104)
  const kind=error?.phase||(/surface texture/i.test(detail)?'texture':
    /Lighting map/i.test(detail)?'lighting':
    /Missing |unavailable for |Failed to fetch|Load failed/i.test(detail)?'file':source)
  const [title,advice]=messages[kind]||messages.render
  const label=source===kind?source:source+' / '+kind
  const code=(offline?'Offline':'Web')+' · '+label
  return {title,advice,code,detail:['webgl','lost'].includes(kind)?'':detail}
}

export function restartTarget(address,light){
  const target=new URL(address)
  if(light)target.searchParams.set('light','1')
  else target.searchParams.delete('light')
  return target.href
}
