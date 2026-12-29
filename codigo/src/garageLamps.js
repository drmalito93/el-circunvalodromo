import * as T from 'three'
import {canvas} from './world/core.js'
import {LensBloom} from './lenses.js'

// The lamps of the car on show: the same glow as on the road, and the light
// they throw on the floor. The pools are drawn, not lit, so the switch never
// makes the garage build its materials again.
const dry={}
export class GarageLamps{
  constructor(scene,car){
    this.car=car.livery
    this.halos=new LensBloom(scene,car)
    // Indoors there is no spray to carry the glow.
    this.halos.strength*=2.2
    const map=this.map=canvas(128,256,(c,w,h)=>{
      // Narrow and bright by the bumper, wide and faint at the far end.
      for(let y=0;y<h;y++){
        const t=y/(h-1),reach=w*(.16+.32*t),near=Math.min(1,t/.13),far=(1-t)**1.7
        const g=c.createLinearGradient(w/2-reach,0,w/2+reach,0)
        for(let i=0;i<=8;i++){
          const u=i/4-1,a=near*far*Math.exp(-3.2*u*u)*(1-u**8)
          g.addColorStop(i/8,`rgba(255,255,255,${a.toFixed(3)})`)
        }
        c.fillStyle=g;c.fillRect(0,y,w,1)
      }
    },false)
    this.material=new T.MeshBasicMaterial({map,color:car.lampGlow?.colour??0xffe6ae,opacity:.75,transparent:true,
      depthWrite:false,blending:T.AdditiveBlending,fog:false})
    this.shape=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2)
    this.pools=new T.Group()
    this.pools.name='Light on the floor'
    const outer=(car.headlights||[]).reduce((far,lamp)=>Math.abs(lamp[0])>Math.abs(far?.[0]||0)?lamp:far,null)
    if(outer)for(const side of [-1,1]){
      const pool=new T.Mesh(this.shape,this.material)
      pool.scale.set(2.3,1,3.1)
      // The top row of the picture is the far edge of the plane.
      pool.rotation.y=Math.PI
      pool.position.set(side*Math.abs(outer[0]),.006,outer[2]-1.62)
      this.pools.add(pool)
    }
    scene.add(this.pools)
  }
  update(root,camera,on,floor=true){
    this.pools.visible=on&&floor
    if(on)this.halos.update(root,camera,0,dry,2,true)
    else this.halos.group.visible=false
  }
  dispose(){
    this.halos.dispose()
    this.map.dispose();this.material.dispose();this.shape.dispose()
    this.pools.removeFromParent()
  }
}
