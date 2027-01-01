import test from 'node:test'
import assert from 'node:assert/strict'
import {sheets} from '../src/circunvalar/sheets.js'
import {fields,keepOnly,takeWires} from '../src/circunvalar/wires.js'

const black=sheets.b.indexOf('paleta')
/** Strips of 4 points: start, end, and the vector across them. */
function strips(list,u=.18){
  const position=[],index=[],uv=[],layer=[],normal=[]
  for(const [a,b,w] of list){
    const n=position.length/3
    for(const [p,k] of [[a,-1],[b,-1],[b,1],[a,1]]){position.push(...p.map((v,i)=>v+w[i]*k));uv.push(u,.5);layer.push(black);normal.push(0,127,0,0)}
    index.push(n,n+1,n+2,n,n+2,n+3)
  }
  return {sheet:'b',tier:'detail',position:new Float32Array(position),uv:new Float32Array(uv),layer:new Uint8Array(layer),normal:new Int8Array(normal),index:new Uint16Array(index)}
}

test('a cable made of crossed strips becomes one line of its thickness',()=>{
  const a=[0,8,0],b=[6,7.8,0]
  const {out,rest}=takeWires(strips([[a,b,[0,.014,0]],[a,b,[0,0,.014]]]))
  assert.equal(out.length,fields)
  assert.equal(rest.length,0)
  assert.ok(Math.abs(out[6]-.014)<.002)
})

test('rails, posts and coloured pieces stay in the mesh, and lose no point',()=>{
  const wire=[[0,8,0],[6,8,0],[0,.014,0]],rail=[[0,1,0],[6,1,0],[0,.06,0]],post=[[0,0,0],[0,6,0],[.014,0,0]]
  const mesh=strips([wire,rail,post]),{out,rest}=takeWires(mesh),kept=keepOnly(mesh,rest)
  assert.equal(out.length,fields)
  assert.equal(kept.index.length,12)
  assert.equal(kept.position.length/3,8)
  assert.ok(Math.max(...kept.index)<8)
  assert.deepEqual([...kept.position.slice(0,3)],[...mesh.position.slice(12,15)])
  assert.equal(takeWires(strips([wire],.6)),null)
})

test('two parallel wires a hand apart are both kept',()=>{
  const {out}=takeWires(strips([[[0,8,0],[6,8,0],[0,.01,0]],[[0,8.3,0],[6,8.3,0],[0,.01,0]]]))
  assert.equal(out.length,2*fields)
})
