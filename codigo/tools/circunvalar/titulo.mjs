// Hornea el fondo de la portada: node tools/circunvalar/titulo.mjs  (necesita playwright y unos dos minutos)
// Escribe public/circunvalar/titulo.webp (lo que se ve), titulo.bin (a qué distancia está cada cosa y dónde
// queda el carro), titulo-alrededor.webp (lo que refleja el carro) y portada.webp (el lugar vacío, para la espera).
import {createServer} from 'vite'
import {createRequire} from 'node:module'
import {writeFile} from 'node:fs/promises'
import {join} from 'node:path'

process.env.VITE_STAGE='circunvalar'
const root=join(import.meta.dirname,'../..'),out=join(root,'public/circunvalar')
const {chromium}=createRequire(import.meta.url)('playwright')
// La calzada sur-norte antes de la calle 26: Residencias Fenicia, la Colpatria, el centro y Atrio.
const sitio={s:2467,lado:-1.6,giro:178,a:.865,dist:6,alto:.82,mira:.8}
// Atardecer después de un aguacero.
const clima=encodeURIComponent(JSON.stringify({standing:.6,sky:0x6f8eb0,fog:0x503d70,sun:2.2,bounce:.6,street:.9,density:.00025}))
const server=await createServer({root,server:{port:5198,host:'127.0.0.1'},logLevel:'error'})
await server.listen()
const browser=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']})
const open=async(query,width,height)=>{
  const page=await browser.newPage({viewport:{width,height}})
  await page.goto('http://127.0.0.1:5198/tools/circunvalar/titulo.html?calidad=high&'+query)
  await page.waitForFunction(()=>document.title==='listo',null,{timeout:300000})
  return page
}
const save=(name,url)=>writeFile(join(out,name),Buffer.from(url.split(',')[1],'base64'))
const stage=await open('mojado=1&mas='+clima,1280,720)
const {fondo,alrededor,list,datos}=await stage.evaluate(o=>hornea(o),sitio)
await stage.close()
let head=JSON.stringify(datos)
if(Buffer.byteLength(head)%2)head+=' '
const size=Buffer.alloc(4);size.writeUInt32LE(Buffer.byteLength(head))
await save('titulo.webp',fondo);await save('titulo-alrededor.webp',alrededor)
await writeFile(join(out,'titulo.bin'),Buffer.concat([size,Buffer.from(head),Buffer.from(Uint16Array.from(list).buffer)]))
const cover=await open('portada=nadie',1920,1080),shot=(await cover.screenshot()).toString('base64')
await save('portada.webp',await cover.evaluate(async data=>{
  const image=new Image();image.src='data:image/png;base64,'+data;await image.decode()
  const c=document.createElement('canvas');c.width=image.width;c.height=image.height
  c.getContext('2d').drawImage(image,0,0);return c.toDataURL('image/webp',.82)
},shot))
await browser.close();await server.close()
