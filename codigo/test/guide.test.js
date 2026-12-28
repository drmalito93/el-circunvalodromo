import test from 'node:test'
import assert from 'node:assert/strict'
import {StageGuide,guideMarkup} from '../src/stageGuide.js'
import {controlsScreen} from '../src/menus.js'
import {stages} from '../src/stages.js'

const caps=html=>[...html.matchAll(/<kbd[^>]*>([^<]+)<\/kbd>/g)].map(m=>m[1])
const keyboard={device:'keyboard'},auto={transmission:'automatic'}

function grid(){
  const view={
    writes:0,
    set innerHTML(html){this.writes++;this.text=html},
    setAttribute(name,value){this[name]=value}
  }
  return {view,guide:new StageGuide(view)}
}

test('the countdown and pause page show both reset actions and the right camera button',()=>{
  const keys=guideMarkup('keyboard','automatic'),pad=guideMarkup('pad','manual')
  assert.deepEqual(caps(keys),['C','R','Backspace','Esc','W','S','A','D','Space'])
  assert.deepEqual(caps(pad),['X','View','Y','Menu','RT','LT','Left stick','A','LB','RB'])
  for(const html of [keys,pad]){
    assert.match(html,/Camera/)
    assert.match(html,/Restart stage/)
    assert.match(html,/Recover .*\+5 s/)
  }
  const pause=controlsScreen()
  assert.match(pause,/Switch view.*C · 1–4.*>X</)
  assert.match(pause,/Restart stage.*>R<.*>View</)
  assert.match(pause,/Recover to road · \+5 s.*>Backspace<.*>Y</)
})

test('the guide stays at the line, clears once moving and returns for every new leg',()=>{
  const {guide,view}=grid()
  for(const stage of stages){
    guide.start(keyboard,auto)
    guide.update({odometer:.1,elapsed:90},keyboard,auto)
    assert.equal(view['aria-hidden'],'false',stage.name)
    guide.update({odometer:4.2,elapsed:1.75,penalty:5},keyboard,auto)
    assert.equal(view['aria-hidden'],'false')
    guide.update({odometer:5,elapsed:3},keyboard,auto)
    assert.equal(view['aria-hidden'],'true')
    guide.update({odometer:0,elapsed:0},{device:'pad'},auto)
    assert.equal(view['aria-hidden'],'true')
  }
  assert.equal(view.writes,1)
  for(const clear of [{odometer:20,elapsed:2.6},{excursion:{}},{retired:true}]){
    guide.start(keyboard,auto)
    guide.update(clear,keyboard,auto)
    assert.equal(view['aria-hidden'],'true')
  }
})

test('input and gearbox changes refresh the guide without rebuilding it every frame',()=>{
  const {guide,view}=grid(),atLine={odometer:0,elapsed:0}
  const keys={...keyboard},settings={...auto}
  guide.start(keys,settings)
  const frame=()=>guide.update(atLine,keys,settings)
  for(let i=0;i<60;i++)frame()
  assert.equal(view.writes,1)
  keys.device='arrows'
  frame()
  assert.deepEqual(caps(view.text).slice(4),['↑','↓','←','→','Space'])
  settings.transmission='manual'
  frame()
  assert.deepEqual(caps(view.text).slice(-2),['Q','E'])
  keys.device='pad'
  frame()
  assert.deepEqual(caps(view.text).slice(-2),['LB','RB'])
  settings.transmission='automatic'
  frame()
  assert.equal(view.text.includes('Shift'),false)
  assert.equal(view.writes,5)
})
