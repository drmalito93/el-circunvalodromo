import {test} from 'node:test'
import assert from 'node:assert/strict'
import {own} from '../src/variant.js'
import {cars} from '../src/cars/index.js'
import {controlsFooter} from '../src/menus.js'
import {patreon,tipButton,modButton,tipScreen} from '../src/circunvalar/tip.js'

test('the tip button waits for a Patreon address',()=>{
  assert.equal(tipButton('es',''),'')
  assert.ok(patreon===''||/^https:\/\/(www\.)?patreon\.com\/\S+$/.test(patreon),patreon)
  assert.match(tipButton('es','https://www.patreon.com/x'),/Veci, gásteme un tinto/)
  assert.match(tipButton('en','https://www.patreon.com/x'),/Veci, buy me a coffee/)
})
test('the tip page says that it is voluntary and how to give only once',()=>{
  assert.match(tipScreen('es','https://www.patreon.com/x'),/voluntario[^]*gratis[^]*no desbloquea nada[^]*cancele la suscripción[^]*href="https:\/\/www\.patreon\.com\/x"/)
  assert.match(tipScreen('en','https://www.patreon.com/x'),/Voluntary[^]*free[^]*unlocks nothing[^]*cancel the membership/)
})
test('the mod button goes to Patreon and does not promise a download',()=>{
  assert.equal(modButton('es',''),'')
  assert.match(modButton('es','https://www.patreon.com/x'),/href="https:\/\/www\.patreon\.com\/x"[^]*Mod para Assetto Corsa[^]*Pronto/)
  assert.match(modButton('en','https://www.patreon.com/x'),/Assetto Corsa mod[^]*Coming soon/)
})
test('the coffee is also offered after a race',{skip:!own},()=>{
  for(const kind of ['results','duoEnd'])assert.match(controlsFooter(kind,false,cars[0]),/data-act="tip"/,kind)
  for(const kind of ['pause','stages'])assert.doesNotMatch(controlsFooter(kind,false,cars[0]),/data-act="tip"/,kind)
})
