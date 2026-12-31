// Development page. Fixed long-lens views of one body in neutral light, for
// checking proportions against photographs. ?paint=galben&view=front|rear|side|fq|rq|top
import * as T from 'three'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {cars,inLivery} from '../src/cars/index.js'
const q=new URLSearchParams(location.search)
const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
r.toneMapping=T.ACESFilmicToneMapping
r.shadowMap.enabled=true
r.setPixelRatio(1)
document.body.append(r.domElement)
const scene=new T.Scene()
scene.background=new T.Color(0xaeb4b8)
scene.environment=new T.PMREMGenerator(r).fromScene(new RoomEnvironment(),.03).texture
scene.environmentIntensity=.75
const sun=new T.DirectionalLight(0xffffff,2.2)
sun.position.set(-3,6,-4);sun.castShadow=true
sun.shadow.normalBias=.03;sun.shadow.mapSize.set(2048,2048)
Object.assign(sun.shadow.camera,{left:-3,right:3,top:3,bottom:-3})
const fill=new T.DirectionalLight(0xffffff,.8);fill.position.set(4,4,5)
const floor=new T.Mesh(new T.PlaneGeometry(40,40),new T.MeshStandardMaterial({color:0x73777a,roughness:.95}))
floor.rotation.x=-Math.PI/2;floor.receiveShadow=true
scene.add(sun,fill,floor)
const angles={front:[0,4],rear:[180,4],side:[-90,2],fq:[-38,8],rq:[-142,9],top:[-60,38]}
const cam=new T.PerspectiveCamera(13,1,.5,60)
let body
async function show(paint=q.get('paint')||'galben',view=q.get('view')||'fq',o={}){
  if(body)scene.remove(body.root)
  const base=cars.find(c=>c.liveries.some(l=>l.id===paint))
  body=await inLivery(base,paint).exterior()
  body.root.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true})
  scene.add(body.root)
  frame(view,o)
}
function frame(view,o={}){
  const [a,e]=(angles[view]||view).map(v=>v*Math.PI/180),d=o.d||(['front','rear'].includes(view)?12:19)
  const at=new T.Vector3(...(o.at||[0,.68,0]))
  cam.fov=o.fov||13
  cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()
  cam.position.set(Math.sin(a)*Math.cos(e)*d,Math.sin(e)*d,-Math.cos(a)*Math.cos(e)*d).add(at)
  if(o.eye)cam.position.set(...o.eye)
  cam.near=o.eye?.03:.5;cam.updateProjectionMatrix()
  cam.lookAt(at)
  r.setSize(innerWidth,innerHeight)
  body.update({...o.state})
  r.render(scene,cam)
}
// The cabin as the driver sees it, over a plain background.
function pit(cockpit,o={}){
  cockpit.scene.background=scene.background
  cockpit.scene.environment=scene.environment
  r.setSize(innerWidth,innerHeight)
  cockpit.update({aspect:innerWidth/innerHeight,rpm:1500,speed:40,...o})
  let eye=cockpit.camera
  // `eye` and `at` look at the cabin from any point of it, in metres.
  if(o.eye){
    eye=new T.PerspectiveCamera(o.fov||60,innerWidth/innerHeight,.03,60);
    const cab=(cockpit.scene.getObjectByName('palanca')??cockpit.scene.getObjectByName('interior dash')??cockpit.scene.getObjectByName('interior Car trim dash')).parent,point=p=>cab.localToWorld(new T.Vector3(...p))
    cockpit.scene.updateMatrixWorld(true)
    eye.position.copy(point(o.eye));eye.lookAt(point(o.at))
  }
  r.render(cockpit.scene,eye)
}
window.studio={show,frame,pit,get body(){return body}}
await show()
document.title='ready'
