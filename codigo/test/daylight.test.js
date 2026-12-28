import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Color,FogExp2} from 'three'
import {Daylight,cloudBreak} from '../src/daylight.js'
import {localWeather} from '../src/climate.js'
import {stages} from '../src/stages.js'
import {fogField} from '../src/mist.js'

test('the forest brightens near the creek and the finish without changing tyre conditions',()=>{
  const track=stages[1]
  const profile=localWeather(track)
  const frozen=JSON.stringify(profile)
  const sky={fog:new FogExp2(profile.fog,profile.density)}
  const sun={color:new Color()},bounce={color:new Color()}
  const a=new Daylight(track,profile,sky,sun,bounce)
  const wet=profile.wetness
  for(let m=0;m<track.length;m++){
    const sample=a.sample(m,m/15)
    assert.equal(sample.rain,profile.rain)
    assert.equal(sample.wetness,wet)
    assert.equal(sample.mistLift,track.sample(m).y)
    assert.ok(sample.sun>=profile.sun&&sample.sun<=6)
    assert.ok(Math.abs(cloudBreak(m+1)-cloudBreak(m))<.01)
    assert.ok(sample.mist>0&&sample.mist<.014)
  }
  assert.ok(cloudBreak(954)>cloudBreak(0)+.1)
  assert.ok(cloudBreak(2319)>.98)
  assert.ok(sun.color.b<sun.color.r*.33)
  a.sample(0,0)
  assert.ok(sun.color.b>sun.color.r*.48)
  assert.equal(JSON.stringify(profile),frozen)
})

test('the mist texture is deterministic with a continuous wrap at each border',()=>{
  const field=fogField(),{data,width:n}=field.image
  assert.deepEqual(data,fogField().image.data)
  assert.equal(data.length,n*n*n)
  for(const stride of [1,n,n*n]){
    let total=0,border=0,length=0
    for(let i=0;i<data.length;i++){
      if(Math.floor(i/stride)%n!==0)continue
      total+=Math.abs(data[i]-data[i+stride])
      border+=Math.abs(data[i]-data[i+(n-1)*stride])
      length++
    }
    assert.ok(total/length>8&&border/total>.77&&border/total<1.38)
  }
})
