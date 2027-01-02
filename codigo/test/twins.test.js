import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {twinShader,secondEye} from '../src/twins.js'
import {setDepth} from '../src/vr.js'

const eye=(x,left,right,turn=0)=>{
  const camera=new T.PerspectiveCamera(),near=.25
  camera.projectionMatrix.makePerspective(-near*left,near*right,near*1.1,-near*.9,near,1000)
  setDepth(camera.projectionMatrix,near,6000)
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
  camera.position.set(2300+x,2650,-4100)
  camera.rotation.y=.7+turn
  camera.updateMatrixWorld()
  return camera
}
const seen=(camera,p)=>new T.Vector4(...p,1).applyMatrix4(camera.matrixWorldInverse).applyMatrix4(camera.projectionMatrix)
// What the injected lines of the shader do.
const carry=(d,c)=>{
  const out=c.clone().applyMatrix4(new T.Matrix4().fromArray(d))
  return c.z<c.w?out.add(new T.Vector4(d[16],d[17],d[18],d[19])):out
}
const points=[[2290,2649,-4112],[2100,2500,-4700],[1500,2600,-6000],[2299,2650.2,-4101.5]]

for(const [name,turn] of [['look the same way',0],['are turned outwards',.09]])test(`every point lands where the right eye sees it when the eyes ${name}`,()=>{
  const left=eye(-.0315,1.19,.84,turn),right=eye(.0315,.84,1.19,-turn),data=secondEye(left,right)
  for(const p of points){
    const want=seen(right,p),got=carry(data,seen(left,p))
    for(const k of 'xyzw')assert.ok(Math.abs(want[k]-got[k])<2e-3*Math.max(1,Math.abs(want.w)),`${p} ${k} ${want[k]} ${got[k]}`)
  }
})
test('the sky stays at the far end, and has no depth of its own',()=>{
  const left=eye(-.0315,1.19,.84),right=eye(.0315,.84,1.19),data=secondEye(left,right)
  const sky=new T.Vector4(.3,.2,1,1),out=carry(data,sky)
  assert.equal(out.z,out.w)
  assert.ok(Math.abs(out.x-(.3*data[0]+data[12]))<1e-6)
  // What a shader puts out of sight stays there.
  const gone=carry(data,new T.Vector4(0,0,2,1))
  assert.ok(gone.z>gone.w)
})
test('only vertex shaders are changed, and their early exits still count',()=>{
  const flat='#version 300 es\nprecision highp float;\nvoid main() {\nif(a>1.){gl_Position=vec4(0.,0.,2.,1.);return;}\ngl_Position=b;\n}'
  const out=twinShader(flat)
  assert.match(out,/^#version 300 es\n#extension GL_OVR_multiview2 : require\nlayout\(num_views=2\) in;/)
  assert.equal(out.match(/void main\(\)/g).length,1)
  assert.match(out,/void firstEye\(\)[^]*firstEye\(\);/)
  const colour='#version 300 es\nout vec4 c;void main(){c=vec4(1.);}'
  assert.equal(twinShader(colour),colour)
})
