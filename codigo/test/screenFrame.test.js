import test from 'node:test'
import assert from 'node:assert/strict'
import {PerspectiveCamera,Vector2,Vector3} from 'three'
import {mount} from '../src/drivingViews.js'
import {framePoint} from '../src/cars/dacia1300/screenFrame.js'
import {glassHeight,screenWidthAt,pane} from '../src/cars/dacia1300/linkage.js'

test('both A-posts meet the exact glass used by the blades, drops and cracks',()=>{
  for(const s of [-1,1])for(let i=0;i<=40;i++){
    const t=i/40
    assert.deepEqual(framePoint(s,t),pane(.34+s*screenWidthAt(t),t*glassHeight))
  }
})

test('the cabin pressings have straight sight lines and keep both onboard views clear',()=>{
  for(const setting of [{x:.007,y:.01,z:.117,pitch:.043,fov:60.5},mount]){
    const camera=new PerspectiveCamera(setting.fov,16/9,.022,4)
    camera.position.copy(setting)
    camera.rotation.x=-setting.pitch
    camera.updateMatrixWorld()
    for(const s of [-1,1]){
      const project=(t,dx,d)=>{
        const p=new Vector3(...framePoint(s,t,dx,d)).project(camera)
        return new Vector2(p.x*960,p.y*540)
      }
      const origin=project(.05,.01,.019)
      const dir=project(.95,.01,.019).sub(origin).normalize()
      for(let i=1;i<20;i++){
        const t=i/20
        const departure=dir.cross(project(t,.01,.019).sub(origin))
        assert.ok(Math.abs(departure)<.01)
        const width=dir.cross(project(t,.037,.0181).sub(project(t,-.0125,-.002)))
        assert.ok(Math.abs(width)>26 && Math.abs(width)<(setting===mount?50:84))
      }
    }
  }
})
