import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Vehicle} from '../src/physics.js'
import {stages} from '../src/stages.js'
import {cars} from '../src/cars/index.js'
import {WiperDrive} from '../src/wipers.js'

test('road film follows the tyre that throws grit and persists across a recovery',()=>{
  const car=new Vehicle(stages[0],cars[0].dynamics)
  const {film}=car
  car.u=18
  for(const t of car.tyres){t.speed=t.vx=18;t.normal=1;t.loose=t.shoulder=t.wet=0}
  car.tyres[0].loose=car.tyres[0].shoulder=1
  car.waterByWheel[0]=1
  for(let i=0;i<2300;i++)film.advance(car,1/120)
  assert.ok(film.arch[0]>film.arch[2]+.42)
  assert.ok(film.water[0]>.97&&film.water[2]===0)
  assert.ok(film.rear>.1)
  const before=film.arch.slice()
  car.recover(466)
  assert.deepEqual(car.film.arch,before)
  assert.ok(car.tyres.every(t=>t.initialized))
  for(let i=0;i<700;i++)film.advance(car,1/120)
  assert.ok(film.arch[0]<before[0]&&film.water[0]<.006)
})

test('a complete sweep gives the same park timestamp when a frame spans the return',()=>{
  const single=new WiperDrive(1),divided=new WiperDrive(1)
  for(const w of [single,divided])w.cycle()
  single.step(2.73,17)
  for(let i=0;i<273;i++)divided.step(.01,17)
  assert.ok(Math.abs(single.parkedAt-.766*3)<1e-8)
  assert.ok(Math.abs(divided.parkedAt-single.parkedAt)<1e-8)
  assert.ok(Math.abs(divided.clock-divided.parkedAt-(single.clock-single.parkedAt))<1e-8)
})
