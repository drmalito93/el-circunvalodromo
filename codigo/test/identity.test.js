import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {home,controlsFooter} from '../src/menus.js'
import {cars,inLivery} from '../src/cars/index.js'
import {wordmark} from '../src/icons.js'

test('the opening screen and browser tab share the 1300Rally mark for every entrant',()=>{
  const shell=readFileSync(new URL('../index.html',import.meta.url),'utf8')
  assert.match(shell,/<title>1300Rally/)
  assert.match(wordmark,/aria-label="1300Rally"/)
  for(const entry of cars)for(const livery of entry.liveries){
    const c=inLivery(entry,livery.id)
    const page=home(c)
    assert.ok(page.includes(wordmark))
    assert.ok(page.includes(c.name))
    assert.ok(page.includes(c.livery.name))
    assert.ok(page.includes('>'+ (livery.year||c.number)+'</b>'))
    assert.deepEqual([...page.matchAll(/data-act="(.*?)" data-option/g)].map(m=>m[1]),['trial','rally','garage','settings'])
  }
  assert.match(controlsFooter('home'),/←.*→/)
})
