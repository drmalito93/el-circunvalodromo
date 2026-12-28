// The built game with its online service, on this computer: leaderboards and
// challenges over a throwaway database. Open two browser profiles to race
// yourself. Build first: VITE_STAGE=circunvalar npx vite build
// Use: node tools/circunvalar/local.mjs [port]
import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {extname,join,normalize} from 'node:path'
import {database} from '../../test/database.js'
import worker from '../../server/worker.js'

const port=Number(process.argv[2]||8788),root=join(import.meta.dirname,'../../dist-circunvalar')
const kinds={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.jpg':'image/jpeg',
  '.png':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2','.woff':'font/woff','.txt':'text/plain'}
const env={DB:database(),ASSETS:{async fetch(request){
  const path=normalize(decodeURIComponent(new URL(request.url).pathname)).replace(/\/$/,'/index.html')
  try{return new Response(await readFile(join(root,path)),{headers:{'content-type':kinds[extname(path)]||'application/octet-stream'}})}
  catch{return new Response('Not found',{status:404})}
}}}
createServer(async(req,res)=>{
  const parts=[]
  for await(const part of req)parts.push(part)
  const reply=await worker.fetch(new Request('http://'+req.headers.host+req.url,{method:req.method,headers:req.headers,
    ...(parts.length?{body:Buffer.concat(parts)}:{})}),env)
  res.writeHead(reply.status,Object.fromEntries(reply.headers))
  res.end(Buffer.from(await reply.arrayBuffer()))
}).listen(port,'127.0.0.1',()=>console.log('http://localhost:'+port))
