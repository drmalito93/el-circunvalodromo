import {test} from 'node:test'
import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import {isWednesday,miataScreen} from '../src/miata.js'
import {modesScreen,controlsFooter} from '../src/menus.js'

test('the Miata gang calls on Wednesdays only, on the local calendar',()=>{
  // 28 December 2026 is a Monday.
  const days=[0,1,2,3,4,5,6].map(n=>isWednesday(new Date(2026,11,28+n,12)))
  assert.deepEqual(days,[false,false,true,false,false,false,false])
  assert.ok(isWednesday(new Date(2026,11,30,0,0,0))&&isWednesday(new Date(2026,11,30,23,59,59)))
})
test('its one button closes it, in the language of the game',()=>{
  for(const [language,thanks] of [['es','Gracias Miata Gang'],['en','Thank U Miata Gang']]){
    const page=miataScreen(modesScreen(),language)
    assert.deepEqual([...page.matchAll(/data-act="([^"]*)" data-option>([^<]*)/g)].map(m=>m.slice(1)),[['miata',thanks]])
    assert.match(page,new RegExp(`/circunvalar/miata/${language}\\.webp"`))
    assert.ok(existsSync(new URL(`../public/circunvalar/miata/${language}.webp`,import.meta.url)))
  }
  assert.equal(controlsFooter('miata'),'')
})
