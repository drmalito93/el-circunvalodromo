import test from 'node:test'
import assert from 'node:assert/strict'
import {hillStages} from '../src/stages.js'
import {avenueFiles} from '../src/circunvalar/survey.js'
import {land} from '../src/circunvalar/fields.js'
import {lands} from '../src/circunvalar/hillSurvey.js'
import {localWeather} from '../src/climate.js'
import {build} from './stageWorld.js'

// Run with VITE_STAGE=circunvalar.
const stages=hillStages.filter(t=>t.land)
test('a stage away from Bogotá only fetches its own land',{skip:!stages.length},()=>{
  for(const t of stages){
    const urls=Object.values(avenueFiles(t))
    assert.ok(urls.length>10&&urls.every(url=>url.startsWith(`/circunvalar/${t.land}/`)||url.startsWith(`/circunvalar/horizonte/${t.land}-`)),t.id)
  }
  for(const t of hillStages.filter(t=>!t.land))assert.ok(!Object.values(avenueFiles(t)).some(url=>/\/(norte|calera|septima|yerbabuena|tocancipa)\//.test(url)),t.id)
})
test('both ways share one road, from the motorway to the pass',{skip:!stages.length},()=>{
  const at=id=>stages.find(t=>t.id===id),up=at('guasca-cuchilla'),down=at('cuchilla-guasca')
  assert.equal(up.length,down.length)
  assert.ok(Math.abs(up.startAltitude+up.elevation-3360)<15,'the pass lies at 3,360 m')
  for(const s of [0,4000,up.length]){
    const a=up.sample(s),b=down.sample(up.length-s)
    assert.ok(Math.hypot(a.x-b.x,a.z-b.z)<.01&&Math.abs(a.y+up.datum-b.y-down.datum)<.01)
  }
  assert.ok(Math.abs(localWeather(up).cloud.from-2900)<1)
})
test('the reservoir of Tominé is water, and nothing grows in it',{skip:!stages.length},()=>{
  const w=build(stages.find(t=>t.id==='guatavita-autopista')),{cover}=w.survey
  let wet=0
  for(const m of w.survey.meshes.filter(m=>m.sheet==='agua'))wet+=m.index.length
  assert.ok(wet>1000)
  for(const t of w.firs)assert.notEqual(cover(t.x,t.z),land.water)
  assert.equal(lands.norte.relief.step,32)
})
test('one road joins Patios, La Calera, Guasca and the pass',{skip:!stages.length},()=>{
  const t=stages.find(t=>t.id==='salitre-cuchilla'),pass=stages.find(t=>t.id==='guasca-cuchilla')
  assert.ok(t.length>23000)
  assert.ok(Math.abs(t.startAltitude+t.elevation-pass.startAltitude-pass.elevation)<6)
  const list=['patios-calera','calera-guasca','salitre-cuchilla'].map(id=>stages.find(t=>t.id===id))
  // Each one sets off before, or shortly after, the place where the last one ends.
  list.slice(1).forEach((t,i)=>assert.ok(t.path[0][1]-list[i].path[0][2]<2000,t.id))
  for(const t of list)for(let i=1;i<t.points.length;i++)assert.ok(Math.hypot(t.points[i].x-t.points[i-1].x,t.points[i].z-t.points[i-1].z)<1.1,'gap at '+i)
})
test('each way along the Séptima keeps to its own carriageway',{skip:!stages.length},()=>{
  const at=id=>stages.find(t=>t.id===id),up=at('calle92-calle170'),down=at('calle170-calle92')
  for(let s=200;s<up.length-200;s+=100){
    const p=up.points[s]
    let near=Infinity
    for(const q of down.points)near=Math.min(near,Math.hypot(p.x-q.x,p.z-q.z))
    assert.ok(near>p.left+2.5,`the carriageways overlap at ${s}: ${near.toFixed(1)} m`)
  }
  const whole=at('caro-calle92')
  for(let i=1;i<whole.points.length;i++){
    const p=whole.points[i],q=whole.points[i-1]
    assert.ok(Math.hypot(p.x-q.x,p.z-q.z)<1.15&&Math.abs(p.y-q.y)<.13,'step at '+i)
  }
})
test('no cattle grazes in the city',{skip:!stages.length},()=>{
  const w=build(stages.find(t=>t.id==='calle92-calle170')),{cover}=w.survey,t=w.track
  for(let s=0;s<t.length;s+=50)for(const d of [-60,-15,15,60]){
    const p=t.sample(s);assert.notEqual(cover(p.x+Math.cos(p.heading)*d,p.z+Math.sin(p.heading)*d),land.pasture)
  }
})
test('one road joins the Autopista and El Salitre over the Alto de Yerbabuena',{skip:!stages.length},()=>{
  const at=id=>stages.find(t=>t.id===id),t=at('autopista-salitre'),up=at('autopista-yerbabuena'),down=at('yerbabuena-salitre')
  assert.ok(Math.abs(t.length-17090)<30)
  assert.ok(Math.abs(up.startAltitude+up.elevation-3000)<25,'the pass lies at about 3,000 m')
  assert.ok(Math.abs(down.path[0][1]-up.path[0][2])<50)
  assert.deepEqual([...new Set(t.surfaces.map(([,kind])=>kind))].sort(),['asphalt','cement','gravel'])
  for(let i=1;i<t.points.length;i++){
    const p=t.points[i],q=t.points[i-1]
    assert.ok(Math.hypot(p.x-q.x,p.z-q.z)<1.1&&Math.abs(p.y-q.y)<.17,'step at '+i)
  }
  // The way back leaves the one-way Autopista alone.
  for(const id of ['salitre-autopista','yerbabuena-autopista'])assert.ok(at(id).path[0][2]>1660,id)
})
test('the Castillo Marroquín stands beside the Autopista, clear of the road',{skip:!stages.length},()=>{
  const w=build(stages.find(t=>t.id==='autopista-yerbabuena')),stone=w.survey.meshes.filter(m=>m.sheet==='castillo_muro')
  assert.ok(stone.length)
  let near=Infinity,top=-Infinity
  for(const m of stone)for(let i=0;i<m.position.length;i+=3){
    top=Math.max(top,m.position[i+1])
    for(let s=850;s<1050;s+=5){const p=w.track.points[s];near=Math.min(near,Math.hypot(p.x-m.position[i],p.z-m.position[i+2]))}
  }
  assert.ok(near>50&&near<100,`${near} m from the road`)
  assert.ok(top>15)
})
test('the Autopista between La Caro and Tocancipá is two carriageways with a median between them',{skip:!stages.length},()=>{
  const at=id=>stages.find(t=>t.id===id),north=at('caro-tocancipa'),south=at('tocancipa-caro')
  assert.ok(Math.abs(north.length-20320)<30&&Math.abs(south.length-20460)<30)
  for(const t of [north,south])for(let i=1;i<t.points.length;i++){
    const p=t.points[i],q=t.points[i-1]
    assert.ok(Math.hypot(p.x-q.x,p.z-q.z)<1.1&&Math.abs(p.y-q.y)<.07,t.id+' step at '+i)
  }
  // Away from the ends, where one carriageway runs on past the other.
  for(let s=400;s<north.length-400;s+=20){
    const p=north.sample(s);let gap=Infinity,facing=0
    for(let i=0;i<south.points.length;i+=3){
      const q=south.points[i],d=Math.hypot(p.x-q.x,p.z-q.z)
      if(d<gap){gap=d;facing=Math.cos(p.heading-q.heading)}
    }
    assert.ok(gap>11,`${gap} m between the axes at ${s}`)
    assert.ok(facing<0,'they run opposite ways at '+s)
  }
})
test('the Autopista runs on past Tocancipá to Sesquilé without a joint',{skip:!stages.length},()=>{
  const at=id=>stages.find(t=>t.id===id),whole=at('briceno-sesquile'),back=at('sesquile-briceno')
  for(const [long,first,second] of [[whole,at('briceno-tocancipa'),at('tocancipa-sesquile')],[back,at('sesquile-tocancipa'),at('tocancipa-briceno')]]){
    assert.ok(long.length>22000&&long.length<24000)
    assert.ok(Math.abs(first.length+second.length+40-long.length)<20,long.id)
    for(let i=1;i<long.points.length;i++){
      const p=long.points[i],q=long.points[i-1]
      assert.ok(Math.hypot(p.x-q.x,p.z-q.z)<1.1&&Math.abs(p.y-q.y)<.07,long.id+' step at '+i)
    }
  }
})
test('nothing stands on the carriageways of the Autopista',{skip:!stages.length},()=>{
  for(const id of ['caro-tocancipa','tocancipa-caro','tocancipa-sesquile','sesquile-tocancipa']){
    const w=build(stages.find(t=>t.id===id)),cells=new Map(),t=w.track
    t.points.forEach(p=>{const k=Math.floor(p.x/8)+':'+Math.floor(p.z/8);if(!cells.has(k))cells.set(k,[]);cells.get(k).push(p)})
    for(const m of w.survey.meshes){
      if(!/^[bc]$|^rotulos|^letreros|^estaciones/.test(m.sheet)||/glow|mark/.test(m.tier))continue
      for(let i=0;i<m.position.length;i+=3){
        const [x,y,z]=m.position.subarray(i,i+3)
        for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(const p of cells.get(Math.floor(x/8)+a+':'+(Math.floor(z/8)+b))??[])
          if(Math.hypot(x-p.x,z-p.z)<4&&y-p.y>.35&&y-p.y<4.3)assert.fail(`${id}: ${m.sheet} ${m.tier} at ${x},${y},${z}`)
      }
    }
  }
})
