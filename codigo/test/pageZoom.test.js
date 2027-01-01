import test from 'node:test'
import assert from 'node:assert/strict'
import {guardPageZoom} from '../src/pageZoom.js'

function page(touch=5){
  const win=new EventTarget(),sight=new EventTarget(),classes=new Set()
  sight.scale=1
  Object.assign(win,{visualViewport:sight,navigator:{maxTouchPoints:touch},getComputedStyle:el=>({display:el.display}),
    document:{documentElement:{classList:{toggle:(name,on)=>on?classes.add(name):classes.delete(name)}}}})
  const send=(type,more={})=>{
    const e=Object.assign(new Event(type,{cancelable:true}),more)
    win.dispatchEvent(e)
    return e.defaultPrevented
  }
  const zoom=scale=>{sight.scale=scale;sight.dispatchEvent(new Event('resize'))}
  return {win,classes,send,zoom}
}
test('a pinch never enlarges the page, and can shrink one that is enlarged',()=>{
  const {win,classes,send,zoom}=page(),enlarged=guardPageZoom(win)
  assert.equal(send('gesturestart',{scale:1}),true)
  zoom(1.8)
  assert.ok(enlarged()&&classes.has('enlarged'))
  assert.equal(send('gesturestart',{scale:1}),false)
  assert.equal(send('gesturechange',{scale:.7}),false)
  assert.equal(send('gesturechange',{scale:1.3}),true)
  zoom(1)
  assert.ok(!enlarged()&&!classes.has('enlarged'))
})
test('a trackpad keeps the zoom of its browser',()=>{
  const {win,send}=page(0)
  guardPageZoom(win)
  assert.equal(send('gesturestart',{scale:1}),false)
})
