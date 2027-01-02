import * as T from 'three'
import {stages} from './stages.js'
import {traps} from './trapRules.js'
import {standalone} from './phone.js'

// The speed cameras, on a post beside each carriageway with an arm over the road. They stand there only while there is traffic.
const aside={south:6.5,north:6.3,autopista:6.9},high=5.9,reach=1
let board
function plate(){
  if(board)return board
  const canvas=document.createElement('canvas'),c=canvas.getContext('2d')
  canvas.width=1024;canvas.height=400
  c.fillStyle='#14181b';c.fillRect(0,0,1024,400)
  c.fillStyle='#ffc329';c.fillRect(14,14,996,372)
  c.fillStyle='#14181b';c.textAlign='center';c.textBaseline='middle'
  c.font='italic 800 190px "Barlow Condensed",Impact,sans-serif'
  c.fillText('RADAR',512,140,940)
  c.font='800 92px "Barlow Condensed",Impact,sans-serif'
  c.fillText('RANKING DE LOS VALIENTES',512,300,940)
  board=new T.CanvasTexture(canvas)
  board.colorSpace=T.SRGBColorSpace
  board.anisotropy=8
  return board
}
export class SpeedCameras{
  constructor(world,climate){
    const {track,course}=world
    this.root=new T.Group()
    this.root.name='Speed cameras'
    this.parts=[];this.posts=[];this.lights={};this.course=course
    const look=(options,lit=true)=>{
      const m=new T.MeshStandardMaterial(options)
      if(lit)m.onBeforeCompile=shader=>world.receiveLamps(shader)
      this.parts.push(m)
      return m
    }
    const steel=look({color:0x8d9599,roughness:.42,metalness:.55}),box=look({color:0xe4e6e3,roughness:.5}),
      glass=look({color:0x0c1013,roughness:.12,metalness:.3}),sign=look({map:plate(),roughness:.55})
    // Readable at night too, as a reflective plate would be.
    if(climate.lamps){sign.emissive.set(0xffffff);sign.emissiveMap=plate();sign.emissiveIntensity=.22}
    for(const [id,{way,s}] of Object.entries(traps)){
      const road=stages.find(t=>t.id===id),p=road?.sample(s)
      // Each land has its own origin.
      if(!p||road.land!==track.land)continue
      const group=new T.Group(),rise=(road.datum??0)-(track.datum??0),x=aside[way]
      group.position.set(p.x,p.y+rise,p.z)
      group.rotation.y=-p.heading
      const px=p.x+Math.cos(p.heading)*x,pz=p.z+Math.sin(p.heading)*x,foot=world.ground(px,pz)-group.position.y-.3
      const add=(g,m,...at)=>{
        const o=new T.Mesh(g,m)
        o.position.set(...at)
        o.castShadow=o.receiveShadow=true
        this.parts.push(g);group.add(o)
        return o
      }
      add(new T.CylinderGeometry(.075,.12,high+.35-foot,14),steel,x,(high+.35+foot)/2,0)
      add(new T.CylinderGeometry(.055,.075,x-reach+.1,12).rotateZ(Math.PI/2),steel,(x+reach)/2,high,0)
      add(new T.BoxGeometry(.34,.9,.26),box,x-.02,foot+1.75,.16)
      // They look back at the cars coming, on this side of the arm.
      for(const cx of [reach+.35,reach+1.15]){
        add(new T.BoxGeometry(.26,.24,.52),box,cx,high-.24,.12)
        add(new T.BoxGeometry(.32,.03,.62),steel,cx,high-.1,.14)
        add(new T.CylinderGeometry(.075,.075,.05,18).rotateX(Math.PI/2),glass,cx,high-.25,.4)
      }
      add(new T.BoxGeometry(.3,.2,.16),glass,reach+.75,high-.25,.2)
      add(new T.BoxGeometry(2.5,1,.05),steel,x-1.9,high-.12,.1)
      add(new T.PlaneGeometry(2.46,.96),sign,x-1.9,high-.12,.13).castShadow=false
      const light=new T.Sprite(new T.SpriteMaterial({color:0xffffff,map:glow(),blending:T.AdditiveBlending,transparent:true,depthWrite:false,fog:false}))
      light.position.set(reach+.75,high-.25,.35)
      light.scale.setScalar(7)
      light.visible=false
      this.parts.push(light.material)
      this.lights[way]=light
      group.add(light)
      this.root.add(group)
      if(course)this.posts.push(course.post({x:px,y:group.position.y+foot,z:pz},.12,high-foot,'steel'))
    }
  }
  fire(way){if(this.lights[way])this.lights[way].fired=performance.now()}
  update(eye){
    // Twelve small pieces each, and a headset on its own counts every one.
    if(standalone&&eye)for(const post of this.root.children)post.visible=post.position.distanceToSquared(eye)<450**2
    for(const light of Object.values(this.lights)){
      const age=light.fired?(performance.now()-light.fired)/1000:1
      light.visible=age<.3
      light.material.opacity=1-age/.3
    }
  }
  dispose(){
    this.root.removeFromParent()
    for(const part of this.parts)part.dispose()
    for(const post of this.posts)this.course.drop(post)
  }
}
let halo
function glow(){
  if(halo)return halo
  const canvas=document.createElement('canvas'),c=canvas.getContext('2d')
  canvas.width=canvas.height=128
  const g=c.createRadialGradient(64,64,0,64,64,64)
  g.addColorStop(0,'#fff');g.addColorStop(.12,'#ffffffd0');g.addColorStop(.4,'#ffffff30');g.addColorStop(1,'#fff0')
  c.fillStyle=g;c.fillRect(0,0,128,128)
  return halo=new T.CanvasTexture(canvas)
}
