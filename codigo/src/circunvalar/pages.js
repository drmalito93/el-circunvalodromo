import {ImageLoader} from 'three'
import {pocket} from '../phone.js'

// A page of textures takes 64 MB once it is open, and a stage has up to a
// dozen. Together they are more than an iPhone gives a tab, and Safari closes
// the game. So a phone opens one page at a time, and lets go of it before the next.
let last=Promise.resolve()
export function oneByOne(urls,use,{fetched,open}){
  // The closed files are small. They all download at once.
  const files=urls.map(url=>fetched(url))
  for(const file of files)file.catch(()=>{})
  return Promise.all(files.map((file,i)=>last=last.catch(()=>{}).then(async()=>{
    const picture=await open(await file)
    try{use(picture,i)}
    finally{picture.close()}
  })))
}

const browser={
  async fetched(url){
    const answer=await fetch(url)
    if(!answer.ok)throw Error('HTTP '+answer.status)
    return answer.blob()
  },
  open:file=>createImageBitmap(file).catch(async()=>{
    const picture=new Image(),url=URL.createObjectURL(file)
    picture.close=()=>{URL.revokeObjectURL(url);picture.src=''}
    picture.src=url
    await picture.decode()
    return picture
  })
}

/** Hand every page to `use`, with its place in the list. `manager` waits for them all. */
export function eachPage(manager,urls,use){
  if(!pocket||!globalThis.createImageBitmap){
    const loader=new ImageLoader(manager)
    urls.forEach((url,i)=>loader.load(url,image=>use(image,i)))
    return
  }
  if(!urls.length)return
  const name=urls[0]
  manager.itemStart(name)
  oneByOne(urls.map(url=>manager.resolveURL(url)),use,browser)
    .catch(error=>{console.error(error);manager.itemError(name)})
    .finally(()=>manager.itemEnd(name))
}
