import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {hillStages,stages} from '../src/stages.js'
import {avenueFiles} from '../src/circunvalar/survey.js'
import {clearAir,horizonFiles,readHorizon} from '../src/circunvalar/horizonte.js'
import {weatherProfiles} from '../src/climate.js'

// Run with VITE_STAGE=circunvalar.
const all=[...stages,...hillStages].filter(t=>t.andes),at=id=>all.find(t=>t.id===id)
const read=track=>readHorizon(Object.fromEntries(Object.entries(horizonFiles(track,true)).map(([k,url])=>{
  const b=gunzipSync(readFileSync(new URL('../public'+url,import.meta.url)))
  return [k,new Uint8Array(b).buffer]
})),track)
test('the rest of Bogotá is fetched where it can be seen, and its lights after dark',{skip:!at('calle92-calle170')},()=>{
  const has=id=>Object.keys(avenueFiles(at(id))).filter(k=>k.startsWith('horizon')).length
  assert.equal(has('norte-sur'),2)
  assert.equal(has('javeriana-candelaria'),3)
  assert.equal(has('calle92-calle170'),2)
  assert.equal(has('lasmonas-bogota'),3)
  for(const id of ['choachi-5','guasca-cuchilla','patios-calera'])assert.equal(has(id),0,id)
})
test('no distant building stands where the map has its own',{skip:!at('calle92-calle170')},()=>{
  const [,x,z]=read(at('norte-sur')).towers
  for(let i=0;i<x.length;i++){
    const a=2*x[i],b=2*z[i]
    assert.ok(!(a>1250&&a<5280&&b>-6570&&b<6640||a>1250&&a<2068&&b>-6570&&b<7560||a>-2560&&a<1340&&b>-3925&&b<5305),a+' '+b)
  }
  const track=at('calle92-calle170'),[,u,v]=read(track).towers,road=[]
  for(let s=0;s<track.length;s+=100)road.push(track.sample(s))
  for(let i=0;i<u.length;i+=7)for(const p of road)assert.ok(Math.hypot(2*u[i]-p.x,2*v[i]-p.z)>400)
})
test('distant ground faces up, and towers stand on the plain or its slopes',{skip:!at('calle92-calle170')},()=>{
  for(const id of ['norte-sur','calle92-calle170']){
    const {ground:[,x,z,,f],towers:[,,,y]}=read(at(id))
    for(let i=0;i<f.length;i+=3){
      const [a,b,c]=[f[i],f[i+1],f[i+2]]
      assert.ok((z[b]-z[a])*(x[c]-x[a])-(x[b]-x[a])*(z[c]-z[a])>=0)
    }
    assert.ok(y.every(h=>h/8>2500&&h/8<3300))
  }
})
test('the town goes on north of the near model',{skip:!at('calle92-calle170')},()=>{
  const inside=(x,z,a,b,c,p,q)=>{
    const side=(i,j)=>(x[j]-x[i])*(q-z[i])-(z[j]-z[i])*(p-x[i]),s=[side(a,b),side(b,c),side(c,a)]
    return s.every(v=>v>=0)||s.every(v=>v<=0)
  }
  const covered=(id,p,q)=>{
    const [,x,z,,f]=read(at(id)).ground
    for(let i=0;i<f.length;i+=3)if(inside(x,z,f[i],f[i+1],f[i+2],p/2,q/2))return true
    return false
  }
  for(let p=2100;p<5300;p+=200)for(const q of [6650,7000,7300,7540])assert.ok(covered('patios-calle92',p,q),p+' '+q)
  const [,x,z]=read(at('patios-calle92')).towers
  assert.ok(x.filter((v,i)=>v>1055&&v<2640&&z[i]>3337&&z[i]<3780).length>600)
})
test('rain and mist keep their own fog',()=>{
  for(const n of ['avenueShower','avenueNightRain','hillMist'])assert.equal(clearAir(weatherProfiles[n],true),weatherProfiles[n].density)
  assert.equal(clearAir(weatherProfiles.avenueDusk,false),weatherProfiles.avenueDusk.density)
  assert.ok(clearAir(weatherProfiles.avenueDusk,true)<weatherProfiles.avenueDusk.density)
})
