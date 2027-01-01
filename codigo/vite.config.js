import {defineConfig} from 'vite'
import {notices} from './scripts/notices.mjs'
import {names} from './scripts/names.mjs'
import {solo,unused,retitle} from './scripts/variant.mjs'
import {readdir,readFile,rm,writeFile} from 'node:fs/promises'
import {join} from 'node:path'

export default defineConfig({
  base:'./',
  build:{outDir:solo?'dist-circunvalar':'dist'},
  plugins:[{
    name:'rally-notices',
    apply:'build',
    async generateBundle(){
      this.emitFile({type:'asset',fileName:'LICENSES.txt',source:await notices()})
      // The names that estadisticas/ shows for each stage and car.
      if(solo)this.emitFile({type:'asset',fileName:'estadisticas/nombres.json',source:JSON.stringify(await names())})
    }
  },{
    name:'rally-variant',
    apply:'build',
    transformIndexHtml:retitle,
    // Artifact pages can't always fetch binary files. Store them as text.
    transform:(code,id)=>solo&&id.endsWith('/src/assetBytes.js')?
      {code:code.replace('return await response.arrayBuffer()','return decodeBytes(await response.text()).buffer')
        .replace('await fetch(assetURL(url))',"await fetch(assetURL(url)+'.txt')"),map:null}:null,
    async closeBundle(){
      if(!solo)return
      const out=join(import.meta.dirname,'dist-circunvalar')
      for(const name of await readdir(out,{recursive:true})){
        if(unused(name.replaceAll('\\','/')))await rm(join(out,name),{recursive:true,force:true})
        else if(/\.(?:bin|hdr|wav|mp3)$/.test(name)){
          await writeFile(join(out,name+'.txt'),await readFile(join(out,name),'base64'))
          await rm(join(out,name))
        }
      }
    }
  }]
})
