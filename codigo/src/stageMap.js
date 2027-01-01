import * as T from 'three'
import {Line2} from 'three/examples/jsm/lines/Line2.js'
import {LineGeometry} from 'three/examples/jsm/lines/LineGeometry.js'
import {LineSegments2} from 'three/examples/jsm/lines/LineSegments2.js'
import {LineSegmentsGeometry} from 'three/examples/jsm/lines/LineSegmentsGeometry.js'
import {LineMaterial} from 'three/examples/jsm/lines/LineMaterial.js'
import {assetBytes} from './assetBytes.js'
import {clamp,mix,stages} from './stages.js'
import {area} from './circunvalar/route.js'
import {streets,unit} from './circunvalar/streets.js'
import {hillFiles,lands} from './circunvalar/hillSurvey.js'
import {relief} from './circunvalar/cerros.js'
import {road} from './circunvalar/roadPath.js'
import {inflate} from './circunvalar/survey.js'
import {landmarks} from './circunvalar/places.js'

// A scale model of the eastern side of Bogotá behind the menus: the hills, the
// main streets, the avenue and, in gold, the stage under the cursor. It is
// drawn by the game's own renderer, so it needs no second WebGL context.
// x grows to the west and z to the north. Heights are drawn a little taller.
const tall=1.45,backdrop=0x0b141a
const sheets=[{url:'/circunvalar/far.bin',...area.far},{url:hillFiles.relief,...relief}]
const bogota={sheets,roads:['CHO','VER','MON','HAT','GUA'],streets:true,avenue:true}
// Each land has an origin of its own, and so a model of its own.
const model=(land,roads,water)=>({sheets:[{url:lands[land].files.relief,...lands[land].relief}],roads,water})
const models={norte:model('norte',['NOR'],2588.5),calera:model('calera',['LCG'],2768.5),septima:model('septima',['SEN','SES','SET']),yerbabuena:model('yerbabuena',['YER']),tocancipa:model('tocancipa',['TCN','TCS'])}
const grounds=new Map()

// Heights above sea level, from the first sheet that covers a point.
async function survey({sheets,water=0}){
  const [cover,...heights]=await Promise.all(['/circunvalar/land.bin',...sheets.map(sheet=>sheet.url)]
    .map(async url=>{
      const data=await assetBytes(url,'Map unavailable'),[a,b]=new Uint8Array(data,0,2)
      return a===31&&b===139?inflate(data):data
    }))
  const layers=sheets.map((sheet,i)=>({...sheet,h:new Uint16Array(heights[i])}))
  const land=new Uint8Array(cover),l=area.land
  const height=(x,z)=>{
    for(const {x:x0,z:z0,step,nx,nz,h} of layers){
      const u=(x-x0)/step,v=(z-z0)/step
      if(u<0||v<0||u>nx-1||v>nz-1)continue
      const i=Math.min(nx-2,Math.floor(u)),j=Math.min(nz-2,Math.floor(v)),p=i+j*nx
      const [a,b,c,d]=[h[p],h[p+1],h[p+nx],h[p+nx+1]]
      if(!a||!b||!c||!d)continue
      return mix(mix(a,b,u-i),mix(c,d,u-i),v-j)*.125
    }
    return NaN
  }
  // Woods, and how light the aerial photograph is. Beyond it, open hills.
  const look=(x,z,y)=>{
    // The bed of the reservoir is flat, at a height of its own.
    if(water)return [Math.abs(y-water)<.07?-1:.3,.36]
    const i=Math.floor((x-l.x)/l.step),j=Math.floor((z-l.z)/l.step)
    if(i<0||j<0||i>=l.nx||j>=l.nz)return [1,.27]
    const k=2*(i+j*l.nx)
    return [land[k]/255,land[k+1]/255]
  }
  return {height,look,bounds:layers.reduce((b,{x,z,step,nx,nz})=>[Math.min(b[0],x),Math.max(b[1],x+step*(nx-1)),
    Math.min(b[2],z),Math.max(b[3],z+step*(nz-1))],[Infinity,-Infinity,Infinity,-Infinity])}
}

const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)}
const paints=['#22303a','#3c4d57','#17352c','#3f6446','#7c7f55','#2f6f93'].map(c=>new T.Color(c).convertLinearToSRGB())
function terrain({height,look,bounds},step){
  const [x0,x1,z0,z1]=bounds,nx=Math.floor((x1-x0)/step)+1,nz=Math.floor((z1-z0)/step)+1
  const position=new Float32Array(nx*nz*3),colour=new Float32Array(nx*nz*3),edge=new Float32Array(nx*nz),index=[]
  const c=new T.Color()
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
    const x=x0+i*step,z=z0+j*step,y=height(x,z),k=i+j*nx,[woods,light]=look(x,z,y)
    position.set([x,Number.isFinite(y)?y*tall:NaN,z],3*k)
    const hill=Math.max(smooth(2660,2760,y),smooth(.35,.75,woods)*.8)
    c.copy(paints[0]).lerp(paints[1],smooth(.16,.46,light))
    c.lerp(paints[2].clone().lerp(paints[3],smooth(2700,3150,y)*.8+.4*light).lerp(paints[4],smooth(3150,3450,y)),hill)
    if(woods<0)c.copy(paints[5])
    c.toArray(colour,3*k)
    edge[k]=!Number.isFinite(y)||!i||!j||i===nx-1||j===nz-1?0:1e9
  }
  // Metres to the nearest place without a height, in two sweeps. The ground
  // fades out there.
  const near=(k,...from)=>{for(const [d,by] of from)edge[k]=Math.min(edge[k],edge[k+d]+by*step)}
  for(let j=1;j<nz-1;j++)for(let i=1;i<nx-1;i++)near(i+j*nx,[-1,1],[-nx,1],[-nx-1,1.4],[-nx+1,1.4])
  for(let j=nz-2;j>0;j--)for(let i=nx-2;i>0;i--)near(i+j*nx,[1,1],[nx,1],[nx+1,1.4],[nx-1,1.4])
  for(let k=0;k<edge.length;k++)edge[k]=smooth(0,1500,edge[k])
  for(let j=0;j<nz-1;j++)for(let i=0;i<nx-1;i++){
    const a=i+j*nx,b=a+1,c=a+nx,d=c+1
    if([a,b,c,d].some(k=>position[3*k+1]!==position[3*k+1]))continue
    index.push(a,c,b,b,c,d)
  }
  for(let k=1;k<position.length;k+=3)if(position[k]!==position[k])position[k]=0
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.BufferAttribute(position,3))
  g.setAttribute('tint',new T.BufferAttribute(colour,3))
  g.setAttribute('edge',new T.BufferAttribute(edge,1))
  g.setIndex(index)
  g.computeVertexNormals()
  const material=new T.ShaderMaterial({name:'Stage map ground',
    uniforms:{backdrop:{value:new T.Color(backdrop).convertLinearToSRGB()},focus:{value:new T.Vector2()},reach:{value:5e3}},
    vertexShader:`attribute vec3 tint;attribute float edge;varying vec3 vTint,vNormal,vAt;varying float vEdge;
      void main(){vTint=tint;vNormal=normal;vEdge=edge;vAt=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`uniform vec3 backdrop;uniform vec2 focus;uniform float reach;varying vec3 vTint,vNormal,vAt;varying float vEdge;
      void main(){
        vec3 n=normalize(vNormal);
        // An afternoon sun over the savannah, and a cool light from above.
        float sun=max(0.,dot(n,normalize(vec3(.62,.62,-.48)))),sky=.5+.5*n.y;
        vec3 c=vTint*(.34+.36*sky+.95*sun);
        float level=vAt.y/${(50*tall).toFixed(1)},w=fwidth(level);
        float line=1.-smoothstep(0.,1.4,abs(fract(level-.5)-.5)/max(w,1e-4));
        c+=vec3(.055,.075,.07)*line*(1.-smoothstep(.25,.7,w))*step(.03,1.-n.y);
        float away=smoothstep(reach,reach*2.3,distance(vAt.xz,focus));
        gl_FragColor=vec4(mix(c,backdrop,max(away,1.-vEdge)),1.);
      }`})
  return new T.Mesh(g,material)
}
function streetLines(name,{height}){
  const bytes=Uint8Array.from(atob(streets[name]),c=>c.charCodeAt(0)),q=new Int16Array(bytes.buffer),out=[]
  for(let i=0;i<q.length;){
    const n=q[i++]
    let last
    for(let k=0;k<n;k++,i+=2){
      const x=q[i]*unit,z=q[i+1]*unit,y=height(x,z)
      if(last&&Number.isFinite(y)&&Number.isFinite(last[1]))out.push(...last,x,y*tall+8,z)
      last=[x,y*tall+8,z]
    }
  }
  return out
}
const lines=(options)=>new LineMaterial({toneMapped:false,...options})

// Up to 400 points, more than the screen can tell apart.
function trace(track,height,lift){
  const n=Math.min(400,Math.max(2,Math.round(track.length/12))),out=[]
  for(let i=0;i<=n;i++){
    const s=track.length*i/n,p=track.sample(s),y=height(p.x,p.z),own=track.datum+p.y
    out.push(new T.Vector3(p.x,(Number.isFinite(y)?Math.max(y,own):own)*tall+lift,p.z))
  }
  return out
}
const flat=points=>points.flatMap(p=>[p.x,p.y,p.z])

export class StageMap{
  constructor(renderer,{phone=false}={}){
    Object.assign(this,{r:renderer,phone,ready:false,time:0,view:null,goal:null,turn:0,tilt:0,zoom:1,pan:new T.Vector3(),courses:new Map(),grown:1,labels:[],models:new Map(),fetching:new Set()})
    this.camera=new T.PerspectiveCamera(32,1,60,60000)
    this.still=globalThis.matchMedia?.('(prefers-reduced-motion:reduce)').matches
  }
  async load(land){
    const model=models[land]??bogota
    if(!grounds.has(model))grounds.set(model,survey(model).catch(error=>{grounds.delete(model);throw error}))
    const ground=await grounds.get(model),{height}=ground,scene=new T.Scene(),surface=terrain(ground,this.phone?96:64)
    scene.add(surface)
    if(model.streets)for(const [name,colour,linewidth,opacity] of [['minor',0x8fa5b1,1,.16],['main',0xb9cad3,1.4,.34]]){
      const g=new LineSegmentsGeometry().setPositions(streetLines(name,ground))
      scene.add(new LineSegments2(g,lines({color:colour,linewidth,opacity,transparent:true,depthWrite:false})))
    }
    // Every road that can be driven, in white, under the chosen stage.
    const avenue=model.avenue?stages.filter(t=>!t.source&&!t.hills).map(track=>trace(track,height,12)):[]
    const hills=model.roads.map(name=>{
      const {x,y,z}=road(name),out=[]
      for(let i=0;i<x.length;i+=20)out.push(new T.Vector3(x[i],Math.max(y[i],height(x[i],z[i])||0)*tall+12,z[i]))
      return out
    })
    for(const points of [...avenue,...hills]){
      const line=new Line2(new LineGeometry().setPositions(flat(points)),
        lines({color:0xe9f0ee,linewidth:1.6,opacity:.5,transparent:true,depthWrite:false}))
      line.renderOrder=1
      scene.add(line)
    }
    // The stage shows through the hills, so its whole course can be read.
    this.shade??=lines({color:0x0a1014,linewidth:9,depthTest:false,transparent:true})
    this.gold??=lines({color:0xffc329,linewidth:5,depthTest:false,transparent:true})
    this.models.set(land,{scene,ground,land:surface})
    if(!land)this.enter()
    this.ready=true
  }
  // The model around a stage. Another land is only fetched when it is shown.
  enter(land){
    const model=this.models.get(land)
    if(!model)return false
    if(this.scene!==model.scene){
      this.route?.forEach(line=>{this.scene.remove(line);line.geometry.dispose()})
      this.route=this.view=null
      Object.assign(this,model,{country:land})
    }
    return true
  }
  // `box` is the free part of the screen. `pins` are places to choose from, on
  // the stage shown or on a `track` of their own. With `ends`, the stage keeps
  // the names of its two ends. `frame` lists stages that have to fit as well.
  open(layer,box,pins=null,{ends=!pins,frame=null,tools=null}={}){
    Object.assign(this,{layer,box,pins,ends,tools,frame:this.ready&&frame?.flatMap(t=>trace(t,this.ground.height,20).filter((_,i)=>i%8===0))})
    this.dirty=true
  }
  show(track,{instant=false}={}){
    if(!this.ready||!this.layer?.isConnected)return
    this.wanted=track
    if(!this.enter(track.land)){
      if(!this.fetching.has(track.land)){
        this.fetching.add(track.land)
        this.load(track.land).then(()=>{if(this.wanted?.land===track.land)this.show(this.wanted,{instant:true})})
          .catch(()=>{}).finally(()=>this.fetching.delete(track.land))
      }
      this.layer.replaceChildren()
      this.labels=[]
      this.route?.forEach(line=>{this.scene.remove(line);line.geometry.dispose()})
      this.route=this.track=null
      return
    }
    const same=this.track===track&&this.route
    this.track=track
    if(!same){
      this.route?.forEach(line=>{this.scene.remove(line);line.geometry.dispose()})
      this.points=trace(track,this.ground.height,20)
      const g=new LineGeometry().setPositions(flat(this.points))
      this.route=[this.shade,this.gold].map((material,i)=>{
        const line=new Line2(g,material)
        line.renderOrder=20+i
        line.frustumCulled=false
        this.scene.add(line)
        return line
      })
      this.turn=this.tilt=0;this.zoom=1;this.pan.set(0,0,0);this.homing=false
      this.grown=this.still||instant?1:0
    }
    this.tools?.classList.toggle('moved',this.moved)
    this.name()
    this.mark(null)
    this.aim()
    if(!this.view||instant)this.view={...this.goal,target:this.goal.target.clone()}
    this.dirty=true
  }
  // Labels are part of the page, so they stay sharp and can be translated.
  name(){
    const {track,points,pins,ground}=this,ends=track.name.split(' – ')
    const add=(kind,text,at,rank,action,label=text)=>{
      const el=document.createElement(action?'button':'span')
      el.className='mapLabel '+kind
      if(action){el.dataset.act=action;el.setAttribute('aria-label',label)}
      el.innerHTML='<i></i><b></b>'
      el.lastChild.textContent=text
      this.layer.append(el)
      this.labels.push({el,at,rank})
    }
    this.layer.replaceChildren(...[this.tools].filter(Boolean))
    this.labels=[]
    const {height}=ground
    if(pins)for(const pin of pins){
      const way=pin.track??track,p=way.sample(pin.s)
      add('pin'+(pin.on?' on':''),pin.name,new T.Vector3(p.x,(way.datum+p.y)*tall+20,p.z),pin.on?0:1,pin.act,pin.label)
    }
    if(this.ends&&track.circuit)add('from','Start and finish',points[0],0)
    else if(this.ends){
      add('from',ends.length===2?ends[0]:'Start',points[0],0)
      add('to',ends.length===2?ends[1]:'Finish',points.at(-1),0)
    }
    const known=[...(pins??[]).map(pin=>pin.name),...(this.ends?ends:[])]
    for(const place of landmarks)if(place.land===track.land&&(place.peak||!known.includes(place.name)))
      add(place.peak?'peak':'place',place.name,new T.Vector3(place.x,height(place.x,place.z)*tall+(place.peak?40:15),place.z),place.peak?2:3)
    this.labels.sort((a,b)=>a.rank-b.rank)
    // The name of the road under the mouse.
    this.hint=document.createElement('span')
    this.hint.className='mapHint'
    this.hint.hidden=true
    this.layer.append(this.hint)
    this.cursor=document.createElement('span')
    this.cursor.className='mapLabel cursor'
    this.cursor.innerHTML='<i></i>'
    this.cursor.hidden=true
    this.layer.append(this.cursor)
  }
  // The place on the road that the driver is inspecting in the profile.
  mark(s){
    if(!this.points)return
    this.at=s===null?null:this.points[Math.round(clamp(s/this.track.length,0,1)*(this.points.length-1))]
    this.cursor.hidden=!this.at
    this.dirty=true
  }
  basis(yaw,pitch){
    // Yaw 0 looks east, towards the hills, from over the city.
    const ahead=new T.Vector3(-Math.cos(yaw)*Math.cos(pitch),-Math.sin(pitch),Math.sin(yaw)*Math.cos(pitch))
    const right=new T.Vector3().crossVectors(ahead,new T.Vector3(0,1,0)).normalize()
    return {ahead,right,up:new T.Vector3().crossVectors(right,ahead)}
  }
  // Distance and target that fit the stage in the free part of the screen.
  fit(yaw,pitch){
    const {left,top,right,bottom}=this.box(),w=innerWidth,h=innerHeight,half=Math.tan(this.camera.fov*Math.PI/360)
    const {ahead,right:side,up}=this.basis(yaw,pitch),course=this.frame||this.points,centre=new T.Box3().setFromPoints(course).getCenter(new T.Vector3())
    // Rays through the edges of the box, for a camera at the origin.
    const x0=(2*left/w-1)*half*w/h,x1=(2*right/w-1)*half*w/h,y0=(1-2*bottom/h)*half,y1=(1-2*top/h)*half
    const q=course.map(p=>{
      const d=p.clone().sub(centre)
      return [d.dot(side),d.dot(up),d.dot(ahead)]
    })
    let far=9000,dx=0,dy=0
    for(let i=0;i<14;i++){
      let [a,b,c,d]=[Infinity,-Infinity,Infinity,-Infinity]
      for(const [x,y,z] of q){
        const depth=Math.max(200,z+far),u=(x+dx)/depth,v=(y+dy)/depth
        a=Math.min(a,u);b=Math.max(b,u);c=Math.min(c,v);d=Math.max(d,v)
      }
      far=clamp(far*Math.max((b-a)/(x1-x0),(d-c)/(y1-y0),.5),3600,80000)
      dx+=((x0+x1)/2-(a+b)/2)*far;dy+=((y0+y1)/2-(c+d)/2)*far
    }
    return {far,yaw,pitch,target:centre.addScaledVector(side,-dx).addScaledVector(up,-dy)}
  }
  aim(){
    const box=this.box(),wide=(box.right-box.left)/(box.bottom-box.top)
    // Look east unless another side shows the stage clearly larger.
    let best
    for(const yaw of [0,.35,-.35,.8,-.8,1.2,1.57]){
      const goal=this.fit(yaw,wide<.8?.95:.66),cost=goal.far*(1+.45*Math.abs(yaw))
      if(!best||cost<best.cost)best={...goal,cost}
    }
    this.goal=best
    if(this.tools)this.tools.style.cssText=`left:${this.phone?box.right:Math.min(innerWidth-12,box.right+54)}px;top:${box.bottom}px`
    this.dirty=true
  }
  // Everything the driver does with the map is kept apart from the view that
  // fits the stage: `pan` in metres on the ground, `turn`, `tilt` and `zoom`.
  get moved(){return this.pan.lengthSq()>1||Math.abs(this.turn)>.01||Math.abs(this.tilt)>.01||Math.abs(this.zoom-1)>.01}
  touched(){
    this.homing=false
    this.held=this.dirty=true
    this.tools?.classList.toggle('moved',this.moved)
  }
  // From the middle of the screen to what lies under a point of it, on level
  // ground. Low views reach very far, so those are held back.
  offset(x,y){
    const v=this.view??this.goal,yaw=v.yaw+this.turn,pitch=clamp(v.pitch+this.tilt,.2,1.5)
    const metres=2*v.far*this.zoom*Math.tan(this.camera.fov*Math.PI/360)/innerHeight
    const u=(x-innerWidth/2)*metres,w=(innerHeight/2-y)*metres/Math.max(.35,Math.sin(pitch)),c=Math.cos(yaw),s=Math.sin(yaw)
    return new T.Vector3(-s*u-c*w,0,-c*u+s*w)
  }
  // A change that leaves the ground under a point of the screen where it was.
  around(x,y,change){
    const before=this.offset(x,y)
    change()
    this.shift(before.sub(this.offset(x,y)))
  }
  // The middle of the view stays over the model.
  shift(by){
    const [x0,x1,z0,z1]=this.ground.bounds,{target}=this.goal
    this.pan.add(by)
    this.pan.x=clamp(this.pan.x,Math.min(0,x0-target.x),Math.max(0,x1-target.x))
    this.pan.z=clamp(this.pan.z,Math.min(0,z0-target.z),Math.max(0,z1-target.z))
    this.touched()
  }
  middle(){
    const {left,right,top,bottom}=this.box()
    return [(left+right)/2,(top+bottom)/2]
  }
  drag(dx,dy){
    const [x,y]=this.middle()
    if(this.route)this.shift(this.offset(x,y).sub(this.offset(x+dx,y+dy)))
  }
  orbit(dx,dy){
    if(this.route)this.around(...this.middle(),()=>{
      this.turn-=dx*.005
      this.tilt=clamp(this.tilt+dy*.004,.2-this.goal.pitch,1.5-this.goal.pitch)
    })
  }
  twist(angle,x,y){
    if(this.route)this.around(x,y,()=>{this.turn+=angle})
  }
  closer(step,x,y){
    if(!this.route)return
    const [mx,my]=this.middle(),[x0,x1,z0,z1]=this.ground.bounds
    this.around(x??mx,y??my,()=>{
      const {far}=this.goal
      this.zoom=clamp(this.zoom*Math.exp(step),Math.min(.6,1400/far),Math.max(1.7,1.3*Math.max(x1-x0,z1-z0)/far))
    })
  }
  // Back to the view that fits the stage.
  home(){
    this.turn=Math.atan2(Math.sin(this.turn),Math.cos(this.turn))
    this.held=false
    this.homing=this.dirty=true
    this.tools?.classList.remove('moved')
  }
  // The tracks whose road passes under a point of the screen, closest first.
  near(tracks,x,y,reach){
    if(!this.route)return []
    const p=new T.Vector3(),w=innerWidth/2,h=innerHeight/2,hits=[]
    for(const track of tracks){
      if(track.land!==this.country)continue
      if(!this.courses.has(track))this.courses.set(track,trace(track,this.ground.height,20))
      let best=Infinity,last=null
      for(const at of this.courses.get(track)){
        p.copy(at).project(this.camera)
        const q=p.z<1?[(p.x+1)*w-x,(1-p.y)*h-y]:null
        if(q&&last){
          const [ax,ay]=last,dx=q[0]-ax,dy=q[1]-ay,k=clamp(-(ax*dx+ay*dy)/(dx*dx+dy*dy||1),0,1)
          best=Math.min(best,Math.hypot(ax+dx*k,ay+dy*k))
        }
        last=q
      }
      if(best<reach)hits.push([best,track])
    }
    return hits.sort((a,b)=>a[0]-b[0]).map(([,track])=>track)
  }
  point(text,x,y){
    if(!this.hint)return
    this.hint.hidden=!text
    if(!text)return
    if(this.hint.textContent!==text)this.hint.textContent=text
    this.hint.style.transform=`translate(${x}px,${y}px)`
  }
  draw(dt){
    if(!this.ready||!this.route||!this.layer?.isConnected)return
    const w=innerWidth,h=innerHeight,{goal,camera,land}=this,size=w+'x'+h
    if(this.size!==size){
      this.size=size
      this.aim()
      const share=clamp(Math.min(w,h)/760,.72,1.5)
      this.shade.linewidth=9*share;this.gold.linewidth=5*share
    }
    this.time+=dt
    const sways=!this.still&&!this.phone&&!this.held
    const k=this.still?1:1-Math.exp(-dt*4.5),v=this.view
    const moving=v.target.distanceTo(goal.target)>1||Math.abs(v.far-goal.far)>1||Math.abs(v.yaw-goal.yaw)>1e-3||this.grown<1
    if(!sways&&!moving&&!this.dirty&&!this.homing)return
    this.dirty=false
    if(this.homing){
      this.pan.multiplyScalar(1-k);this.turn*=1-k;this.tilt*=1-k;this.zoom+=(1-this.zoom)*k
      if(!this.moved){this.pan.set(0,0,0);this.turn=this.tilt=0;this.zoom=1;this.homing=false}
    }
    v.target.lerp(goal.target,k)
    for(const key of ['far','yaw','pitch'])v[key]+=(goal[key]-v[key])*k
    this.grown=Math.min(1,this.grown+dt/.9)
    const drawn=1-(1-this.grown)**3
    this.route[0].geometry.instanceCount=Math.max(1,Math.round(drawn*(this.points.length-1)))
    const yaw=v.yaw+this.turn+(sways?.06*Math.sin(this.time*.22):0),pitch=clamp(v.pitch+this.tilt,.2,1.5),far=v.far*this.zoom
    const {ahead}=this.basis(yaw,pitch)
    camera.aspect=w/h
    const target=this.eye??=new T.Vector3()
    target.copy(v.target).add(this.pan)
    camera.position.copy(target).addScaledVector(ahead,-far)
    // Over the hills, however close.
    const under=this.ground.height(camera.position.x,camera.position.z)*tall+far*.08+120-camera.position.y
    if(under>0){camera.position.y+=under;target.y+=under}
    camera.up.set(0,1,0)
    camera.lookAt(target)
    camera.near=Math.max(20,far*.02);camera.far=far*6
    camera.updateProjectionMatrix();camera.updateMatrixWorld()
    land.material.uniforms.focus.value.set(target.x,target.z)
    land.material.uniforms.reach.value=far*.85
    const {r}=this
    r.setRenderTarget(null)
    r.setClearColor(backdrop,1)
    r.clear()
    r.render(this.scene,camera)
    r.setClearColor(0,0)
    this.place(w,h)
  }
  place(w,h){
    const taken=[],p=new T.Vector3()
    // Names keep clear of the buttons of the map.
    if(this.tools&&(!this.phone||this.moved)){const {right,bottom}=this.tools.getBoundingClientRect();taken.push([right-44,bottom-(this.phone?44:this.moved?132:86),right,bottom])}
    const put=(el,at)=>{
      p.copy(at).project(this.camera)
      const x=(p.x+1)*w/2,y=(1-p.y)*h/2
      el.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`
      return p.z<1&&x>-40&&x<w+40&&y>-20&&y<h+20?[x,y]:null
    }
    const spots=this.labels.map(label=>[label,put(label.el,label.at)]),free=this.box(),hits=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1]
    // Names also stay clear of the dots of the other checkpoints.
    const dots=spots.filter(([label,at])=>at&&label.rank<2).map(([label,[x,y]])=>[label,[x-9,y-9,x+9,y+9]])
    for(const [label,at] of spots){
      // Peaks and places are left out behind the panels of a phone,
      // and behind the settings beside a map with places to choose from.
      let shown=!!at&&(label.rank<2||!this.phone&&!(this.pins&&at[0]<free.left-20)||at[0]>free.left-20&&at[0]<free.right+20&&at[1]>free.top-10&&at[1]<free.bottom+10)
      if(shown){
        label.width??=label.el.lastChild.offsetWidth+18
        const [x,y]=at,wide=label.width,first=this.side(label,x,wide,w)
        const boxed=left=>[left?x-wide:x-8,y-14,left?x+8:x+wide,y+14]
        const fits=box=>!taken.some(t=>hits(box,t))&&!dots.some(([other,dot])=>other!==label&&hits(box,dot))
        // A checkpoint may write its name on the other side of its dot.
        const left=label.rank===1&&!fits(boxed(first))&&fits(boxed(!first))&&(first?x+wide<w:x-wide>free.left-60)?!first:first
        label.el.classList.toggle('left',left)
        // Places give way to the ends of the stage and to the checkpoints.
        // A checkpoint without room for its name still shows its dot.
        const room=!label.rank||fits(boxed(left))
        shown=room||label.rank===1
        label.el.classList.toggle('bare',!room)
        if(room)taken.push(boxed(left))
      }
      label.el.classList.toggle('away',!shown)
    }
    if(this.at)put(this.cursor,this.at)
  }
  side(label,x,width,w){
    return x+width>Math.min(w,this.box().right+24)
  }
  dispose(){
    for(const {scene} of this.models.values())scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose()})
    this.models.clear();this.courses.clear()
    this.shade?.dispose();this.gold?.dispose()
    this.ready=false
  }
}
