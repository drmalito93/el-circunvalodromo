// Browser A/B benchmark. Every row drives the same car and identical stretch,
// with one part of the production pipeline bypassed. No driver or records data.
const median=(array,p=.5)=>[...array].sort((a,b)=>a-b)[Math.floor(p*array.length)]
const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve))

function replace(host,key,value){
  const before=host[key]
  host[key]=value
  return ()=>{host[key]=before}
}
function noScene(renderer,scene){
  const {r}=renderer
  const render=r.render
  return replace(r,'render',function(s,c){
    if(s!==scene)render.call(r,s,c)
  })
}
function hideBatches(renderer,match){
  const {world,scene}=renderer
  const batches=[]
  scene.traverse(o=>{if(o.isMesh&&match(o))batches.push(o)})
  const update=world.update
  return replace(world,'update',function(...args){
    update.call(world,...args)
    for(const o of batches)o.visible=false
  })
}
function noCamera(renderer,match){
  const {r,scene}=renderer
  const render=r.render
  return replace(r,'render',function(s,c){
    if(s!==scene||!match(c))render.call(r,s,c)
  })
}

export async function profile(renderer,mode,reset,step,panel,tests){
  const {r,optics,scene,cockpit}=renderer
  const nop=()=>{}
  function tier(value){
    const restore=replace(renderer,'preset','auto')
    const preset=replace(renderer.budget,'observe',()=>value)
    return ()=>{preset();restore()}
  }
  const variants={
    normal:()=>nop,
    native:()=>tier(0),
    temporal:()=>tier(1),
    '87%':()=>tier(2),
    '75%':()=>tier(3),
    '64%':()=>tier(4),
    'no trees':()=>hideBatches(renderer,o=>o.isInstancedMesh&&(o.renderOrder<=-5.8||o.geometry.attributes.cell)),
    'no crowns':()=>hideBatches(renderer,o=>o.isInstancedMesh&&o.renderOrder>=-6&&o.renderOrder<=-5.8),
    'no tree cards':()=>hideBatches(renderer,o=>o.isInstancedMesh&&o.geometry.attributes.cell),
    'no grass':()=>hideBatches(renderer,o=>o.isInstancedMesh&&o.material.alphaToCoverage&&!o.geometry.attributes.cell),
    'no rain':()=>replace(renderer.drizzle?.mesh||{},'visible',false),
    'no mirror':()=>replace(renderer.mirrors,'pass',()=>0),
    'no plane':()=>noCamera(renderer,c=>c===renderer.world.shallows?.eye),
    'main camera only':()=>noCamera(renderer,c=>c!==renderer.cam),
    'fixed shadows':()=>{
      const render=r.render
      return replace(r,'render',function(s,c){
        if(s===scene)r.shadowMap.autoUpdate=false
        render.call(r,s,c)
      })
    },
    'full area':()=>replace(renderer,'cropCabin',false),
    'one world sample':()=>{
      const target=optics.sceneBuffer,samples=target.samples
      target.dispose();target.samples=0
      return ()=>{target.dispose();target.samples=samples}
    },
    'one cabin sample':()=>{
      const target=optics.interiorBuffer
      if(!target)return nop
      const samples=target.samples
      target.dispose();target.samples=0
      return ()=>{target.dispose();target.samples=samples}
    },
    'fixed reflections':()=>replace(renderer.probe,'capture',()=>renderer.probe.target.texture),
    'no shutter':()=>replace(renderer,'blur',0),
    'no cabin':()=>replace(optics,'drawInterior',nop),
    'no cabin shading':()=>replace(optics,'drawInterior',(r,s,c)=>{r.clearDepth();r.render(s,c)}),
    'no world':()=>noScene(renderer,scene),
    'no glass':()=>replace(cockpit.scene.getObjectByName('Rain on windscreen').material,'visible',false),
    'single sample':()=>{
      const a=optics.sceneBuffer,b=optics.interiorBuffer
      const aa=a.samples,bb=b?.samples
      a.dispose();a.samples=0
      if(b)b.dispose(),b.samples=0
      return ()=>{a.dispose();a.samples=aa;if(b)b.dispose(),b.samples=bb}
    },
    'no AO':()=>noScene(renderer,optics.ambient),
    'no mist':()=>noScene(renderer,optics.scatter),
    'no resolve':()=>noScene(renderer,optics.finish),
    'no history':()=>noScene(renderer,optics.accumulate),
    'no post':()=>replace(renderer,'optics',null),
    '82% scale':()=>{
      const original=r.getPixelRatio()
      r.setPixelRatio(original*.82)
      return ()=>r.setPixelRatio(original)
    },
    'final':()=>nop
  }
  const lines=[]
  panel.style.whiteSpace='pre'
  panel.style.fontFamily='monospace'
  const names=tests?.length?tests:['normal','fixed reflections','no cabin','no cabin shading','no world','no shutter','single sample','no AO','no mist','no resolve','no history','no post','82% scale','final']
  for(const name of names){
    if(!variants[name])continue
    panel.textContent=lines.concat('Testing '+name+'…').join('\n')
    reset()
    const restore=variants[name]()
    const frames=[],submit=[],triangles=[]
    try{
      let before=await frame()
      for(let i=0;i<83;i++){
        const start=performance.now()
        step(1/60)
        const cpu=performance.now()-start
        const now=await frame()
        if(i>=16){
          frames.push(now-before)
          submit.push(cpu)
          triangles.push(r.info.render.triangles/1000)
        }
        before=now
      }
    }finally{
      restore()
    }
    const avg=frames.reduce((x,y)=>x+y,0)/frames.length
    const ms=n=>n.toFixed(1).padStart(5)
    lines.push(name.padEnd(19)+String(Math.round(1000/avg)).padStart(4)+' fps   '+ms(avg)+' ms   p95 '+ms(median(frames,.95))+'   CPU '+ms(median(submit))+'   '+Math.round(median(triangles))+'k')
  }
  return 'Measured '+mode+' '+r.domElement.width+'×'+r.domElement.height+'\n'+lines.join('\n')
}
