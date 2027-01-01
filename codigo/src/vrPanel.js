import * as T from 'three'
import {say} from './i18n.js'

// A headset cannot show the page, so its words are read from there and
// painted on boards in front of the driver.
const gold='#ffc329',white='#fffdf2',dim='#fffdf2b0'
const type=(size,heavy=true)=>(heavy?'italic 800 ':'700 ')+size+"px 'Barlow Condensed',Impact,sans-serif"
const words=el=>el?.textContent.replace(/\s+/g,' ').trim()||''
const all=(root,query)=>[...root.querySelectorAll(query)]
const shown=el=>!!el&&!el.closest('[hidden]')

class Board{
  constructor(width,height,metres){
    const canvas=this.canvas=document.createElement('canvas')
    canvas.width=width;canvas.height=height
    this.pen=canvas.getContext('2d')
    const map=this.map=new T.CanvasTexture(canvas)
    map.colorSpace=T.SRGBColorSpace
    map.anisotropy=4
    this.mesh=new T.Mesh(new T.PlaneGeometry(metres,metres*height/width),
      new T.MeshBasicMaterial({map,transparent:true,depthTest:false,depthWrite:false,toneMapped:false,fog:false}))
    this.mesh.frustumCulled=false
  }
  // Paint only when what it says has changed.
  show(facts,paint){
    const key=JSON.stringify(facts)
    if(key===this.key)return
    this.key=key
    const {pen,canvas}=this
    pen.clearRect(0,0,canvas.width,canvas.height)
    pen.textBaseline='alphabetic'
    pen.textAlign='left'
    paint(pen,facts,canvas)
    this.map.needsUpdate=true
  }
  dispose(){
    this.map.dispose()
    this.mesh.geometry.dispose()
    this.mesh.material.dispose()
  }
}
function line(pen,text,x,y,{size=40,colour=white,align='left',heavy=true,room=960}={}){
  if(!text)return
  pen.font=type(size,heavy)
  pen.fillStyle=colour
  pen.textAlign=align
  pen.fillText(text,x,y,room)
}

// One option of a menu: its name, and the value that it holds.
function option(el){
  const setting=el.matches('.setting')
  const name=setting?el.querySelector('span'):el.querySelector('strong')||el.querySelector('span')||el
  const value=setting?el.querySelector('b'):el.matches('.specialStage')?el.querySelector(':scope>b'):null
  return {name:words(name).toUpperCase(),value:words(value),turns:setting&&!!value,on:el.classList.contains('selected')}
}
const notes={
  stages:ui=>[...all(ui,'.zones [aria-pressed=true] span').map(el=>'◀  '+words(el)+'  ▶'),
    all(ui,'.stageFacts li').map(words).join('  ·  '),all(ui,'.personalBest>*').map(words).join(': ')],
  results:ui=>all(ui,'.resultScore').map(el=>words(el.querySelector('.resultTag'))+'   '+words(el.querySelector('.resultTime'))),
  garage:ui=>[words(ui.querySelector('.garageInfo h2')),words(ui.querySelector('#specName')),words($('paintReadout')?.querySelector('b')),...all(ui,'.garageStats>span').map(el=>
    words(el.querySelector('small'))+': '+words({textContent:[...el.childNodes].slice(1).map(n=>n.textContent).join('')})),
    ...all(ui,'.lockNote>p').slice(0,1).map(words)],
  pause:ui=>all(ui,'.vrPace').map(words),
  miata:ui=>[ui.querySelector('.miata img').alt],
  board:ui=>all(ui,'.boardRows tr,.boardRows li,.boardRows .boardNote').slice(0,5).map(row=>
    [...row.children].map(words).filter(Boolean).join('  ')||words(row))
}
// `document` is missing when the tests load this file.
const $=id=>document.getElementById(id)
export function readMenu(ui,screen){
  const options=all(ui,'[data-option]').map(option)
  const lines=(notes[screen]?.(ui)??all(ui,options.length?'.roamBest':'p').slice(0,7).map(words)).filter(Boolean)
  return {title:words(ui.querySelector('h2'))||'El Circunvalódromo',sub:words(ui.querySelector('header p')),options,lines}
}
// The part of a long list around the chosen option.
export function visibleRows(options,room){
  const at=Math.max(0,options.findIndex(row=>row.on))
  const from=Math.max(0,Math.min(at-(room>>1),options.length-room))
  return {from,rows:options.slice(from,from+room)}
}
function paintMenu(pen,{title,sub,options,lines,hint},{width,height}){
  pen.fillStyle='#0b141ae8'
  pen.beginPath()
  pen.roundRect(0,0,width,height,28)
  pen.fill()
  pen.fillStyle=gold
  pen.fillRect(48,50,10,74)
  line(pen,title.toUpperCase(),78,116,{size:88,room:900})
  line(pen,sub,78,166,{size:34,colour:dim,heavy:false,room:900})
  let y=220
  for(const text of lines){line(pen,text,48,y,{size:34,colour:gold,heavy:false,room:928});y+=42}
  y+=8
  const step=66,room=Math.max(1,Math.floor((height-y-80)/step)),{from,rows}=visibleRows(options,room)
  if(from)line(pen,'▲',width-40,y-6,{size:24,colour:dim,align:'right'})
  for(const {name,value,turns,on} of rows){
    if(on){pen.fillStyle=gold;pen.fillRect(36,y,width-72,step-8)}
    const colour=on?'#101717':white
    line(pen,name,60,y+44,{size:44,colour,room:value?520:880})
    line(pen,turns?'◀ '+value+' ▶':value,width-60,y+42,{size:36,colour,align:'right',room:330})
    y+=step
  }
  if(from+rows.length<options.length)line(pen,'▼',width-40,y+14,{size:24,colour:dim,align:'right'})
  line(pen,hint,width/2,height-28,{size:30,colour:dim,align:'center',heavy:false})
}

function readRace(){
  const note=el=>{
    const drawing=el.querySelector('svg')
    return {path:drawing.querySelector('path').getAttribute('d'),flip:drawing.style.transform.includes('-1'),
      colour:el.style.getPropertyValue('--note'),grade:words(el.querySelector('b')),far:words(el.querySelector('small'))}
  }
  const points=$('hesiPoints')
  return {speed:words($('speed')),gear:words($('gear')),
    // Hundredths would repaint the board on every frame.
    time:shown($('roamHud'))?'':words($('timer')).slice(0,-2),gap:shown($('comparison'))?words($('gap')):'',
    slower:$('comparison').classList.contains('slower'),
    points:shown(points)?words(points)+'  '+words($('hesiTimes')):'',trouble:words($('mechanical')),
    notes:all($('pace'),'.note').slice(0,2).map(note)}
}
function paintRace(pen,{speed,gear,time,gap,slower,points,trouble,notes},{width,height}){
  pen.fillStyle='#0b141ab8'
  pen.beginPath()
  pen.roundRect(0,0,width,height,26)
  pen.fill()
  line(pen,gear,60,128,{size:92,colour:gold,align:'center',room:90})
  line(pen,speed,250,128,{size:118,align:'right',room:150})
  line(pen,'km/h',262,126,{size:34,colour:dim,heavy:false})
  line(pen,points||time,32,212,{size:62,room:320})
  line(pen,trouble||gap,32,262,{size:34,colour:trouble||slower?'#ff8a72':'#8adb7f',heavy:false,room:330})
  notes.forEach((n,i)=>{
    const x=374+i*138
    pen.save()
    pen.translate(x+(n.flip?104:0),24)
    pen.scale(n.flip?-2.5:2.5,2.5)
    pen.strokeStyle=n.colour
    pen.lineWidth=5
    pen.lineJoin='round'
    pen.stroke(new Path2D(n.path))
    pen.restore()
    line(pen,n.grade,x+52,192,{size:64,colour:n.colour,align:'center',room:100})
    line(pen,n.far,x+52,246,{size:36,align:'center',room:124})
  })
}
function readCall(){
  const on=el=>el?.classList.contains('show')?words(el):''
  return {cue:words($('cue')),text:on($('hesiShout'))||on($('trapCall'))||words($('feedback'))||on($('toast')),call:on($('hesiCall'))}
}
function paintCall(pen,{cue,text,call},{width}){
  pen.shadowColor='#000c'
  pen.shadowBlur=12
  line(pen,cue,width/2,150,{size:170,colour:gold,align:'center'})
  if(!cue)line(pen,text,width/2,90,{size:60,align:'center'})
  if(!cue)line(pen,call,width/2,170,{size:66,colour:gold,align:'center'})
  pen.shadowBlur=0
}

// Everything written that the driver sees, in metres from the seat's eye.
export class HeadsetBoards{
  constructor(ui){
    this.ui=ui
    this.scene=new T.Scene()
    this.menu=new Board(1024,900,.74)
    this.menu.mesh.position.set(0,-.02,-.86)
    this.race=new Board(660,284,.3)
    this.call=new Board(1024,220,.62)
    this.radar=new T.CanvasTexture($('radar'))
    this.radar.colorSpace=T.SRGBColorSpace
    this.scene.add(this.menu.mesh,this.race.mesh,this.call.mesh)
    this.due=0
  }
  // Behind the car there is no dashboard in the way.
  place(outside){
    const {race,call}=this
    race.mesh.position.set(...(outside?[-.72,-.56,-1.5]:[.4,-.2,-.86]))
    race.mesh.rotation.set(outside?-.3:-.2,outside?.3:-.42,0)
    race.mesh.scale.setScalar(outside?1.9:1)
    call.mesh.position.set(0,outside?.3:.2,-1.3)
  }
  update(now,screen,driving,outside){
    this.menu.mesh.visible=!driving
    this.race.mesh.visible=this.call.mesh.visible=driving
    if(driving)this.place(outside)
    // Reading the page and sending pictures costs time. Ten a second is enough.
    if(now<this.due&&screen===this.screen)return
    this.due=now+100
    this.screen=screen
    if(driving){
      this.race.show(readRace(),paintRace)
      this.call.show(readCall(),paintCall)
    }else{
      const facts=readMenu(this.ui,screen)
      facts.hint=say(screen==='garage'?'Up and down: car · Grips or Q and E: livery · B or Esc: back':facts.options.length?'Stick or arrows: move · A or Enter: select · B or Esc: back':'B or Esc: back')
      this.menu.show(facts,paintMenu)
    }
  }
  dispose(){
    for(const board of [this.menu,this.race,this.call])board.dispose()
  }
}
