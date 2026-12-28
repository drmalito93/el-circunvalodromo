// Vite handles imports and CSS URLs. Game data also contains literal public
// paths so the offline builder can replace them with embedded data URLs.
// Resolve these against the page (including a Pages project or fork path).
export function assetURL(path,base=import.meta.env?.BASE_URL ?? '/'){
  if(!path?.startsWith('/')||path.startsWith('//')||base==='/')return path
  return base+path.slice(1)
}

// The portable game stores files inside the document. Read binary data
// directly, without creating multi-megabyte Request URLs on a file: origin.
export function decodeBytes(encoded, typed=Uint8Array.fromBase64){
  if(typed)return typed.call(Uint8Array,encoded)
  const raw=atob(encoded),out=new Uint8Array(raw.length)
  for(let i=0;i<raw.length;i++)out[i]=raw.charCodeAt(i)
  return out
}

export async function assetBytes(url,description){
  try{
    if(url.startsWith('data:')){
      const start=url.indexOf(',')
      if(start<0||!url.slice(0,start).endsWith(';base64'))throw Error('Invalid embedded file')
      return decodeBytes(url.slice(start+1)).buffer
    }
    const response=await fetch(assetURL(url))
    if(!response.ok)throw Error('HTTP '+response.status)
    return await response.arrayBuffer()
  }catch(cause){
    throw new Error(description,{cause})
  }
}
