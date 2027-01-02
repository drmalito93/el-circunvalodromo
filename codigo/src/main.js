import {FramePacer} from './graphics.js'
import {needsHomeScreen,showHomeScreenPanel} from './homeScreen.js'
import {detailFor,detailChoices} from './detail.js'
import {failureInfo,restartTarget} from './boot.js'
import {RaceFilm} from './raceFilm.js'
import './raceFilm.css'
import {legReport,enterLeg,service,serviceTime,mend} from './damage.js'
import './service.css'
import {Workshop} from './workshop.js'
import './style.css'
import './title.css'
import './itinerary.css'
import './photo.css'
import './replay.css'
import './clip.css'
import './finish.css'
import './hud.css'
import {cars,firstCar,inLivery,stepLivery} from './cars/index.js'
import {brandOf} from './brands.js'
import {specialsOf,sameSpecial,isSpecial} from './almanejo.js'
import {stages,timedStages,rallyStages,zoneStages,unlockStages,choachiStages,choachiZone} from './stages.js'
import {Vehicle,stepSize} from './physics.js'
import {Controls} from './controls.js'
import {StageGuide} from './stageGuide.js'
import {views,selectView,insideMode} from './drivingViews.js'
import {lookBack} from './lookBack.js'
import {saveFrame} from './photo.js'
import {PhotoSession,photoScreen,photoFooter} from './photoMenu.js'
import {RallyTape} from './replay.js'
import {classify,recordKey,timesKey,lineKey,packLine,unpackLine} from './timing.js'
import {FinishPhoto} from './finish.js'
import {ReplaySession,replayScreen,replayFooter} from './replayMenu.js'
import {Sound} from './audio.js'
import * as menus from './menus.js'
import {tipScreen} from './circunvalar/tip.js'
import {icon} from './icons.js'
import {setLanguage,current,say} from './i18n.js'
import {showHUD,drawHUD,feedback} from './hud.js'
import {own} from './variant.js'
import {phone,pocket,standalone,stopped,loadingStep} from './phone.js'
import {guardPageZoom} from './pageZoom.js'
import {TouchPads,steeringChoice} from './touch.js'
import {LaserPad} from './laser.js'
import './touch.css'
import {Board} from './board.js'
import {boardScreen,physicsScreen,boardList,boardKinds,boardSpan,boardTabs,carRows,boardRows,localRows,boardMine,measure,finishBoard,refusalText,refusalMark} from './boardMenu.js'
import {Completed} from './completed.js'
import {Unlocks,Padlocks,RaceLock,Feats,penix} from './unlocks.js'
import './unlocks.css'
import {Surprise} from './surprise.js'
import './prize.css'
import './brands.css'
import './almanejo.css'
import {sloganBanner} from './slogans.js'
import './slogans.css'
import {Music,mix,withMix} from './music.js'
import {tracks} from './circunvalar/tracks.js'
import './board.css'
import {Duels,carKey,firstRival} from './duel.js'
import {RoomLink} from './link.js'
import {LiveRace} from './live.js'
import {duelsScreen,duelList,duelScreen,duelPanel,duelTrouble,lobbyScreen,openingScreen,inviteScreen,waitScreen,livePause,liveEnd,messageScreen} from './duelMenu.js'
import './duel.css'
import {Seat,SplitRace,firstSeats,keepSeats,seatChoices,takeSeat} from './split.js'
import {splitScreen,splitPause,splitEnd,SplitHud} from './splitMenu.js'
import {WheelFeedback} from './feedback.js'
import {WheelPanel} from './wheelPanel.js'
import './split.css'
import {Traffic} from './traffic.js'
import {Headset,headsetReady,requestHeadset,nextPicture,ways as pictureWays,rungs} from './vr.js'
import {nameScreen,keys as nameKeys,typeKey,stepKey} from './vrName.js'
import './vr.css'
import {bestKey,wayBack,ways,legs,nextLeg,alongside,oncoming,turned,roadOf,legOf as roadLeg} from './roads.js'
import {placesOf,placeOf} from './circunvalar/places.js'
import {HesiScore} from './hesi.js'
import {Shouter} from './shouts.js'
import {SpeedTrap} from './speedTrap.js'
import {traps,marks,siteOf} from './trapRules.js'
import {chooseWeather} from './climate.js'
import {trapCall,trapAhead,trapReading,hideTrap,roamScreen,roamPause,roamArrival,showRoamHud,drawRoamHud,hideRoamHud,call,shout,score as points,modes,skies,levels} from './roamMenu.js'
import {passing,shutter} from './trafficSound.js'
import './roam.css'
import './modes.css'
import {Cup,readPick,circuitOf,turnPick as turnCup} from './racing/cup.js'
import {cupScreen,cupFacts,cupFriendsScreen,cupPause,cupEnd,cupTable,showCupHud,hideCupHud,drawCupHud,skyFor} from './racing/cupMenu.js'
import {roomKey,readRoom} from './racing/rules.js'
import './racing/cup.css'
import './stageDeck.css'
import './stageMap.css'
import {MapGestures,choose} from './mapGestures.js'
import './curvaCiega.css'
import {startMeter} from './meter.js'
import {isWednesday,miataScreen} from './miata.js'
import './miata.css'

const $=id=>document.getElementById(id)
const session=new Map()
const store=(k,v)=>{
  try{
    localStorage.setItem('dr.v1.'+k,JSON.stringify(v))
    session.delete(k)
    return true
  }catch{session.set(k,v);return false}
}
const get=k=>{
  if(session.has(k))return session.get(k)
  try{return JSON.parse(localStorage.getItem('dr.v1.'+k))||{}}catch{return {}}
}
const settings={language:'es',quality:'auto',transmission:'automatic',driving:own?'auto':'simulation',steering:'thumb',sensitivity:1,vibration:.65,shake:.5,blur:1,comparison:'delta',films:'both',fps:'off',adaptive:'auto',frameLimit:'screen',strain:0,
  wheelForce:.7,wheelRoad:.5,wheelTurn:'900°',wheels:{},wheelSigns:{},
  engineVolume:1,roadVolume:1,weatherVolume:1,muted:false,...withMix(get('settings'))}
const lightMode=new URLSearchParams(location.search).get('light')==='1'
let detailOverride=lightMode?'low':null
const sessionSettings=()=>{
  const quality=detailOverride||settings.quality
  return {...settings,...detailFor(quality,settings.detail,settings.strain),quality}
}
const pacer=new FramePacer(parseInt(settings.frameLimit)||0)
function fitView(){
  view.custom=settings.detail
  view.strain=settings.strain
  view.adaptive=settings.adaptive
  view.frameLimit=pacer.limit
  view.resize(sessionSettings().quality)
}
const audio=new Sound(), controls=new Controls(key)
const wheelPanel=own&&!phone?new WheelPanel($('wheelPanel'),controls,settings,()=>store('settings',settings)):null
audio.prepare()
let songTimer
$('nextSong').innerHTML=icon('next')
$('nextSong').hidden=!own||!tracks.length
const music=new Music(audio,own?tracks:[],track=>{
  const label=$('song')
  label.querySelector('b').textContent=track.artist?`${track.title} · ${track.artist}`:track.title
  label.classList.add('show')
  clearTimeout(songTimer)
  songTimer=setTimeout(()=>label.classList.remove('show'),4600)
})
const board=new Board({get,store,cars,stages})
const unlocks=new Unlocks({get,store,cars:own?cars:[],stages:unlockStages,board})
const choachi=new Unlocks({get,store,cars:own?cars:[],stages:choachiStages,board,mark:'penix',ids:penix,zone:choachiZone})
const completed=new Completed({get,store,cars,board})
const scores=new Feats({get,store,cars:own?cars:[]})
const circuitWin=new RaceLock({get,store,cars:own?cars:[]})
const padlocks=new Padlocks(unlocks,choachi,circuitWin,scores)
// Whether the driver knows that the fast cars are open, and the run that
// opened them.
const surprise=new Surprise({get,store,cars:own?cars:[]})
// `hidden` is the car that the driver chose, while its stand-in runs.
let hidden=null,prizeDue=null,prizeShow=null
// The garage and every list of cars leave out what would give the joke away.
const fleet=()=>surprise.shown(cars)
// The garage lists the Especiales Almanejo instead of the cars of one maker.
let specials=false
let fastOpen=unlocks.open,prizeRun=null
const newlyOpen=()=>!fastOpen&&(fastOpen=unlocks.open)
// The run that wins the red Sentra counts once the leaderboard takes it, a
// moment after the results are on screen. Its prize follows from there.
let choachiOpen=choachi.open
function winChoachi(){
  if(choachiOpen||!(choachiOpen=choachi.open))return
  prizeDue={car:choachi.prizes[0],won:'choachi'}
  setTimeout(offerPrize,1500)
}
const offerPrize=()=>{if(prizeDue&&['results','home','board'].includes(screen))showPrize()}
const duels=new Duels(board)
// `duel` is the ghost challenge being driven and `live` the race in real time.
let duel=null,live=null,duelCard=null,duelBusy=false,duelNote='',duelOrigin='home',ownCar=null
const pick={car:null,stage:0}
// Two drivers on this screen: `twoUp` holds what they chose, `duo` the race.
let twoUp=null,duo=null,duoAudio=null
// Free Roam and NO VECI: what the driver chose, and the drive itself.
let roamPick=null,roam=null
// Circuitos de Carreras: the race as chosen, and the one being driven.
let cupPick=null,cup=null,cupAudio=null
const shouter=new Shouter()
let boardStage=0,boardCar=null,boardOrigin=null,boardTurn=0,boardOwn=null,pilotEdit=null,finishState=null
const getCar=(base,paint=settings.liveries?.[base.id])=>inLivery(base,paint)
// The garage shows locked cars, but never leaves with one.
const chosenCar=()=>{
  const chosen=cars.find(c=>c.id===settings.carId)
  return getCar(chosen&&!padlocks.locked(chosen)?chosen:firstCar)
}
// Before an event, look up the times of the car that will run it.
function readTimes(entry=surprise.raced(car)){
  records=get(timesKey(entry))
  recordsOf=entry.id
}
function toTheStart(){
  const entry=live||duel?car:surprise.raced(car)
  if(entry!==car){hidden=car;car=entry}
  if(recordsOf!==car.id)readTimes(car)
}
function backFromEvent(){
  if(!hidden)return
  car=getCar(cars.find(c=>c.id===hidden.id))
  hidden=null
  readTimes()
}
function returnLocked(){
  if(!padlocks.locked(car))return
  car=chosenCar()
  readTimes()
}
let car=lightMode?firstCar:chosenCar(), records, recordsOf
readTimes()
let bench,carry,movie
let repainting=false,paintTarget=null,fromGrid=false,previewIndex=0,zone=0
if(own)document.body.classList.add('bogota')
document.body.classList.toggle('phone',phone)
const enlarged=guardPageZoom()
document.body.classList.toggle('standalone',standalone)
const pads=phone?new TouchPads($('touch'),controls):standalone?new LaserPad($('touch'),controls):null
// On an iPhone the button explains how to play without the browser's bars.
$('full').hidden=phone&&!document.fullscreenEnabled&&!needsHomeScreen
// The view behind the car costs less than the cabin and shows more road.
const firstView=phone?2:0
let meter=null
let initializing, titleReady=false, takePhoto=false, photo=null
let tape=null,replay=null,results=''
let finishPhoto=null,reference=null
const ui=$('ui')
const startGuide=new StageGuide($('startGuide'))
let screen='', selected=0, stageIndex=0, mode=phone?2:0, full=false, times=[], previous='home',returnTo='home'
// Offer a road that this player has not finished yet, in any car.
if(own)stageIndex=Math.max(0,timedStages.findIndex(t=>!cars.some(c=>get(timesKey(c))[recordKey(t)])))
let raceState='count', menuBeforePause=0
// The headset, while the game is being played in it.
let vr=null,vrBusy=false
let view, vehicle, countdown, stepBank=0, lastFrame=0, lastSplit=0, cueEnd=0
let toastTimer
function toast(message,ms=1250){
  $('toast').textContent=message
  $('toast').classList.add('show')
  clearTimeout(toastTimer)
  toastTimer=setTimeout(()=>$('toast').classList.remove('show'),ms)
}
function updateButtons(){
  audio.set(settings.muted,settings.volume,settings)
  duoAudio?.set(settings.muted,settings.volume,settings)
  // Heard from inside another car, and without a second rain.
  cupAudio?.set(settings.muted,settings.volume*.55,{...settings,weatherVolume:0})
  music.set(settings.musicVolume)
  const sound=settings.muted||!settings.volume
  $('sound').innerHTML=icon(sound?'off':'on')
  $('sound').setAttribute('aria-label',sound?'Enable sound':'Mute sound')
  $('nextSong').disabled=sound||!settings.musicVolume
  $('full').innerHTML=icon(document.fullscreenElement?'exit':'full')
  $('full').setAttribute('aria-label',document.fullscreenElement?'Exit fullscreen':'Fullscreen')
  $('pause').innerHTML=icon('pause')
  $('vr').innerHTML=icon('headset')
}
updateButtons()
document.addEventListener('fullscreenchange',updateButtons)
function select(i,blip=false){
  const list=ui.querySelectorAll('[data-option]')
  if(!list.length)return
  const idx=(i+list.length)%list.length
  if(blip&&idx!==selected)audio.ui('select')
  const moved=idx!==selected
  selected=idx
  list.forEach((b,j)=>b.classList.toggle('selected',j===idx))
  if(screen==='stages'){
    const t=menus.stageRows(full,zone)[idx]
    previewIndex=stages.indexOf(t)
    if(!full)stageIndex=previewIndex
    menus.previewStage(ui,t,idx,full,records,car,s=>stageMap?.mark(s))
    showOnMap(t)
  }
  if(screen==='board'&&moved){
    const {from}=boardSpan(stages,boardNow().kind)
    if(boardStage!==from+idx){boardStage=from+idx;loadBoard()}
  }
}
function panelSwitch(){
  const lid=view.panels.active,button=$('panelSwitch')
  button.hidden=!lid
  if(lid){
    const panel=car.pickup&&lid.name==='Hatch'?'tailgate':car.rearEngine?'engine cover':lid.name.toLowerCase()
    button.querySelector('span').textContent=(lid.up?'Close ':'Open ')+panel
  }
}
function lampSwitch(){
  const button=$('lampSwitch'),on=view.headlamps
  button.setAttribute('aria-pressed',String(on))
  button.querySelector('span').textContent=button.title=on?'Lights off':'Lights on'
}
function page(kind,html='',which=0){
  if(finishPhoto&&!['results','replay','photo','board','tip'].includes(kind)){
    finishPhoto.dispose()
    finishPhoto=null
  }
  screen=kind
  titleReady=false
  const play=kind==='race'||kind==='count', film=kind==='film', both=kind==='duo'
  const overlay=kind==='roamEnd'||kind==='cupEnd'||kind==='duoPause'||kind==='duoEnd'||kind==='pause'||kind==='results'||kind==='versus'||(menus.isSettings(kind)&&previous==='pause')||
      (kind==='controls'&&(returnTo==='pause'||returnTo==='settings'&&previous==='pause'))
  document.body.dataset.screen=kind
  document.body.classList.toggle('render',play||film||both||overlay||kind==='garage'||kind==='brands'||kind==='photo'||kind==='replay'||kind==='prize')
  document.body.classList.remove('mapped')
  document.body.classList.toggle('shade',!film&&!['duo','race','count','garage','home','photo','replay','results','prize'].includes(kind))
  $('hud').hidden=!play
  // On the road only the song button stays, next to the pause button.
  $('meta').hidden=film||both||kind==='loading'
  $('meta').classList.toggle('driving',play)
  ui.innerHTML=html
  // The names slide on a phone held sideways.
  if(kind==='garage')document.querySelector('.fullNames [aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'center'})
  $('footer').innerHTML=kind==='photo'?photoFooter():kind==='replay'?replayFooter():menus.controlsFooter(kind,full,kind==='duels'?pick.car:car)
  if(kind==='garage'){panelSwitch();lampSwitch()}
  if(!play&&!film){audio.stop();duoAudio?.stop();cupAudio?.stop();controls.clear();pads?.clear()}
  // The first seconds on the road can still be too much for a phone.
  if(kind==='count'||film){
    loadingStep('road')
    clearTimeout(settled)
    settled=setTimeout(()=>loadingStep(null),6000)
  }else if(!['loading','race'].includes(kind))loadingStep(null)
  if(vr)headsetMenu(kind)
  else if(kind==='home')inviteHeadset()
  select(which)
  if(kind==='results')paintFinishBoard()
  // One that came while the driver was elsewhere.
  if(prizeDue&&kind==='home')setTimeout(offerPrize,700)
  if(kind==='loading')music.play(html.includes('loadingShot')?null:'menu')
  else if(play||film||both||kind==='replay')music.play('race')
  else if(kind==='pause'||kind==='photo'||overlay&&kind!=='results')music.play('race',.4)
  else music.play('menu')
}
let graphicsLost=false,settled=0
function failed(error,phase){
  if(graphicsLost&&phase!=='lost')return
  console.error(error)
  movie=null
  const issue=failureInfo(error,phase,location.protocol==='file:')
  page('error',menus.errorScreen(issue,lightMode))
  const report=$('diagnosis')
  report.textContent=issue.code+(issue.detail?' · '+issue.detail:'')
}
function restartGame(light){
  const href=restartTarget(location.href,light)
  if(href===location.href)location.reload()
  else location.replace(href)
}
async function prepare(at){
  at('render')
  if(!initializing)initializing=import('./render.js').then(({RallyRenderer})=>{
    view=new RallyRenderer($('view'),lightMode)
    view.garageSound=cue=>audio.latch(cue)
    view.blur=settings.blur
    view.hands=settings.hands!==false
    view.onStrain=level=>{
      settings.strain=level;store('settings',settings)
      if(level===2)toast('Lower detail to keep up · Settings, Graphics')
    }
    fitView()
  })
  await initializing
  at('car')
  await view.setCar(car)
}
async function home(which=0){
  endDuel();endSplit();returnLocked()
  vehicle=tape=replay=null;times=[];full=false;mode=firstView;results=''
  page('home',menus.home(car,lightMode),which)
  let phase
  try{
    await prepare(key=>phase=key)
    if(screen!=='home'||vr)return
    phase='title'
    await view.cover()
    if(screen!=='home')return
    view.drawCover(0)
    titleReady=true
    checkDuelNews()
    document.body.classList.add('render')
  }catch(e){
    if(screen==='home')failed(e,phase)
  }
}
// The leg of the rally being driven, or the place of the stage in the menus.
const legOf=n=>stages.indexOf(rallyStages[n])
const place=()=>full?rallyStages.indexOf(stages[stageIndex]):stageIndex
// ---- The map behind the stage menus ----
let stageMap=null,mapLoading=null,mapPage=''
// The buttons of the map, and once, how to handle it.
function mapTools(){
  const el=document.createElement('div')
  el.className='mapTools'
  el.innerHTML=`<button data-act="mapZoom:1" aria-label="Zoom in">${icon('more')}</button><button data-act="mapZoom:-1" aria-label="Zoom out">${icon('less')}</button>
    <button class="mapHome" data-act="mapHome" aria-label="Centre the map">${icon('aim')}</button>${mapTip?`<p class="mapTip">${phone?'Move with one finger, zoom and turn with two':'Drag to move, wheel to zoom, right button to turn'}</p>`:''}`
  return el
}
// The part of the window that the menus leave free for the map.
const mapWindow=()=>{
  const {left,top,right,bottom}=(ui.querySelector('.mapWindow')??ui.querySelector('.mapLayer')).getBoundingClientRect()
  return right-left>40&&bottom-top>40?{left,top,right,bottom}:{left:0,top:0,right:innerWidth,bottom:innerHeight}
}
async function openMap(track,pins,options){
  if(!own||vr)return
  const from=screen
  try{
    mapLoading??=(async()=>{
      await prepare(()=>{})
      const {StageMap}=await import('./stageMap.js'),map=new StageMap(view.r,{phone})
      await map.load()
      return map
    })()
    const map=await mapLoading,layer=ui.querySelector('.mapLayer')
    // The driver may have moved on while it loaded.
    if(screen!==from||!layer||vr)return
    stageMap=map
    view.scalePixels(1)
    // Another road on the same page is a flight, and not a cut.
    const instant=mapPage!==from
    mapPage=from
    gestures.cancel()
    map.open(layer,mapWindow,pins?.(),{...options?.(),tools:mapTools()})
    map.show(from==='stages'?stages[previewIndex]:track(),{instant})
    document.body.classList.add('render','mapped')
  }catch(error){
    // The photographs stay on screen without it.
    console.error(error)
    mapLoading=null
  }
}
function showOnMap(track){
  if(stageMap&&document.body.classList.contains('mapped'))stageMap.show(track)
}
function startMenu(isRally=false,preview=isRally?legOf(0):stageIndex){
  endDuel();endSplit();returnLocked()
  vehicle=tape=null;carry=null;results=''
  full=isRally;times=[]
  if(full)stageIndex=legOf(0)
  else if(own)zone=Math.max(0,menus.zoneOf(stages[preview]))
  page('stages',menus.stagesScreen(full,records,car,zone,own?completed.stages():undefined),Math.max(0,menus.stageRows(full,zone).indexOf(stages[preview])))
  openMap()
}
const tick=nextPicture
async function load(garage=false){
  if(garage)backFromEvent()
  else toTheStart()
  const track=garage?null:cup?.circuit??stages[stageIndex]
  page('loading',menus.loadingScreen(track,place(),hidden||car))
  if(track){music.prepare('race');loadingStep('render')}
  await tick();await tick()
  let phase
  try{
    await prepare(key=>{phase=key;if(track)loadingStep(key)})
    await view.setTraffic(!!roam)
    if(screen!=='loading')return
    phase=garage?'garage':'stage'
    if(garage){
      await view.prepareStudio()
      if(screen!=='loading')return
      view.showroom()
      if(own)openBrands()
      else{specials=false;page('garage',menus.garageScreen(car,fleet(),0,padlocks))}
    }else{
      if(own)await view.setRival(live?.rival?getCar(car,live.rival.paint):null)
      if(own)await view.setField(cup?cup.rivals.map(car=>({car})):null)
      await view.race(track,undefined,loadingStep)
      if(screen!=='loading')return
      if(live){
        // The first picture takes longest. Draw it before saying ready.
        vehicle=new Vehicle(track,car.dynamics,view.climate,view.world.course,car.livery)
        view.draw(vehicle,mode,0,settings.shake,null,0,null,{rival:{s:15,offset:0,yaw:0,speed:0,steer:0,brake:0,roll:0,pitch:0,heave:0}})
        page('wait',waitScreen(live.rival.name))
        live.setLoaded()
      }else if(cup)lineUpCup()
      else if(roam)setOffRoam()
      else resetStage(!duel)
    }
  } catch(e){
    failed(e,phase)
  }
}
function turnZone(to,which=0){
  const n=menus.zones.length
  zone=(to+n)%n
  const rows=menus.stageRows(false,zone)
  startMenu(false,stages.indexOf(rows.at(which)))
  ui.querySelector('.zones [aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'center'})
}
function resetStage(showFilm=false){
  if(cup)return lineUpCup()
  vehicle=new Vehicle(stages[stageIndex],car.dynamics,view.climate,view.world.course,car.livery)
  enterLeg(vehicle,carry)
  tape=new RallyTape()
  view.spray.clear()
  view.world.paths?.clear()
  view.chaseHeading=null;view.frame=0
  lastSplit=0;stepBank=0;countdown=3;cueEnd=0
  $('hud').classList.remove('quiet')
  const best=records[recordKey(vehicle.track)]
  reference=best?unpackLine(get(lineKey(car,vehicle.track)),vehicle.track,best):null
  if(duel)reference=duel.rival.path
  if(live)reference=live
  const against=duel?.rival.name||live?.rival.name
  showHUD(vehicle,place(),best,against&&'vs '+against+(duel?' · '+menus.time(duel.rival.ms/1000):''))
  if(carry&&serviceTime(vehicle.condition))feedback('Damage carried over   ·   Esc to service',4.5)
  controls.clear()
  if(showFilm&&settings.films==='both'&&!vr)return cinema('start')
  startCountdown()
}
// The phone only gets the button in a car that has the exhaust brake.
function showChoke(){
  pads?.root.classList.toggle('hasChoke',!!vehicle?.spec.exhaustBrake)
  pads?.root.querySelector('.chokeKey').classList.toggle('down',!!vehicle?.choke)
}
function startCountdown(){
  startGuide.start(controls,settings,cup?'cup':false,!!vehicle.spec.exhaustBrake)
  showChoke()
  pads?.root.classList.toggle('manualGears',settings.transmission==='manual')
  meter?.drive(cup?'cup':duel||live?'duel':full?'rally':'trial',cup?cup.circuit.id:vehicle.track.id,car)
  page('count')
  view.spray.clear();view.world.paths?.clear()
  view.frame=0;view.chaseHeading=null
  view.draw(vehicle,mode,0,settings.shake)
  lastFrame=performance.now()
  if(live)$('cue').textContent=''
  else countCue(3)
  if(away())pause()
}
function cinema(kind,score){
  movie=new RaceFilm(kind,vehicle,tape)
  page('film',menus.filmScreen(kind,vehicle,place(),car,score))
  movie.render(view,audio,ui,0)
  lastFrame=performance.now()
  if(away())pause()
}
function endFilm(){
  if(!movie||screen!=='film')return
  const start=movie.start
  movie=null
  lastFrame=performance.now()
  if(start)startCountdown()
  else showResults()
}
function countCue(n){
  $('cue').className=n===0?'green':''
  $('cue').textContent=n||'GO'
  audio.ui(n?'count':'green')
}
function pauseMenu(){return live&&cup?livePause(cup.circuit,raceState==='race',true):cup?cupPause(cup,vehicle,tape.available>=1,raceState==='race'):roam?roamPause(roam,vehicle,tape.available>=1,raceState==='race'):live?livePause(vehicle.track,raceState==='race'):menus.pauseScreen(vehicle.track,tape.available>=1,vehicle,raceState==='race')}
function pause(){
  if(screen==='film'){endFilm();if(screen==='count')pause();return}
  if(screen==='replay'){replay.desk?.pause();replay.pause();return}
  if(!['race','count'].includes(screen))return
  raceState=screen
  page('pause',pauseMenu())
}
function openReplay(){
  if(live||vr)return
  if(screen==='race')pause()
  if(!['pause','results','cupEnd'].includes(screen)||!view)return
  if(tape.available<1){toast('Drive for a second to start a replay');return}
  tape.mark(vehicle)
  replay=new ReplaySession(tape,view,audio,settings,toast,screen,selected)
  showReplay()
}
function showReplay(){
  page('replay',replayScreen(replay,place(),car))
  replay.bind(ui)
  replay.draw(0)
  lastFrame=performance.now()
}
function closeReplay(){
  const {origin,selected}=replay
  replay.close()
  replay=null
  if(origin==='results')finishPhoto.restore()
  else view.draw(vehicle,mode,0,settings.shake)
  page(origin,origin==='pause'?pauseMenu():results,selected)
  if(origin==='cupEnd')paintCupEnd()
}
function openPhoto(){
  if(live||vr)return
  if(screen==='race'||screen==='count')pause()
  if(!['pause','replay'].includes(screen)||!view)return
  if(replay){
    replay.pause()
    replay.draw(0)
    document.body.classList.remove('noFrame')
  }
  const subject=replay?.vehicle??vehicle
  photo=new PhotoSession(view,subject,toast)
  if(replay?.previousShot)photo.camera.fromTripod(replay.previousShot,view.cam,view.ext.root)
  page('photo',photoScreen(photo.camera,subject,place(),car))
  photo.bind(ui)
}
function closePhoto(){
  photo.close()
  photo=null
  if(replay)return showReplay()
  view.draw(vehicle,mode,0,settings.shake)
  page('pause',pauseMenu())
}
function resume(){
  if(vehicle?.retired)return
  controls.clear();lastFrame=performance.now();audio.unlock()
  page(raceState)
}
function recover(){
  if(roam)return mendRoam()
  if(cup)return recoverCup()
  if(screen==='pause')resume()
  if(screen!=='race')return
  vehicle.recover(Math.max(0,vehicle.s))
  view.spray.clear()
  vehicle.penalty+=5;view.chaseHeading=null;view.frame=0
  tape.mark(vehicle)
  feedback('Road recovery   +5 s')
}
function finish(){
  if(cup)return finishCup()
  if(roam?.mode==='hesi')completed.crossed(vehicle.track,roam.at)
  if(roam)return roam.road==='choachi'?leaveLeg():turnRoam()
  const v=vehicle,t=v.track
  times.push(v.time)
  const score=classify(v,records,full,times,rallyStages.length)
  if((score.best||score.rallyBest)&&!store(timesKey(car),records))toast('Times saved for this session only')
  if(score.best)store(lineKey(car,t),packLine(tape))
  results=menus.resultsScreen(v,full,score,place(),tape.topSpeed)
  if(own)publish(t,car,v.time)
  if(live){
    live.finish(v.time)
    audio.ui('watch')
    return showVersus()
  }
  if(own&&!full)settleDuel()
  if(own&&score.complete&&surprise.win())prizeDue={car:surprise.prize,won:'rally'}
  if(settings.films!=='off'&&tape.available>.2&&!vr)return cinema('finish',score)
  showResults()
}
// A car just won: the Captiva in the full rally, before the times, the red
// Sentra on the road to Choachí, or the March on a circuit.
async function showPrize({car:prize,won}=prizeDue){
  prizeDue=null
  page('prize',menus.prizeScreen(prize,won))
  audio.ui('watch')
  if(vr)return
  let show
  try{
    const {PrizeShow}=await import('./prizeShow.js')
    if(screen!=='prize')return
    show=prizeShow=new PrizeShow(view,getCar(prize))
    await show.load()
  }catch(error){
    // The words are enough if the car can't be drawn.
    console.error(error)
    show?.close()
    if(prizeShow===show)prizeShow=null
  }
}
function closePrize(){
  prizeShow?.close()
  prizeShow=null
  if(cup&&vehicle)showCupEnd()
  else if(vehicle)showResults()
  else home()
}
function showResults(){
  if(prizeDue)return showPrize()
  if(!vr)finishPhoto=new FinishPhoto(view,vehicle,tape,toast)
  page('results',results)
  finishPhoto?.draw()
  audio.ui('watch')
}
// Show where the run lands. Drivers with a nickname publish on their own.
async function publish(stage,entry,seconds){
  const state=finishState={stage,car:entry,kind:'wait'}
  const show=next=>{
    if(finishState!==state)return
    Object.assign(state,next)
    paintFinishBoard()
  }
  try{
    if(!board.pilot.id){
      const rows=await board.times(stage),ms=Math.round(seconds*1000)
      if(board.pending().some(run=>run.stage===stage&&run.car.id===entry.id))
        show({kind:'join',place:rows.length<300?rows.filter(row=>row.ms<=ms).length+1:0})
      return
    }
    show({kind:'sending'})
    let answer=await board.sync(stage,entry)
    if(!answer){
      const car=await board.place(stage,entry)
      answer={all:car&&{...car,place:car.overall},car}
    }
    show(answer.all?{kind:'placed',answer,model:entry.name}:{kind:'none'})
  }catch(error){
    // A copy without the service stays quiet.
    show(error.code==='offline'&&!board.pilot.id?{kind:'none'}:{kind:'problem',note:refusalText(error),mark:refusalMark(error)})
  }
}
function paintFinishBoard(){
  const panel=$('finishBoard')
  if(!panel)return
  // Repainting must not take away a half-written nickname.
  if(finishState?.kind==='join'&&panel.querySelector('form'))return
  // A challenge comes first. Joining the board can wait for another run.
  const state=duel&&finishState?.kind==='join'?null:finishState
  if(duelCard?.kind==='offer'&&panel.querySelector('#duelName'))duels.rename($('duelName').value)
  if(duelCard?.kind==='offer')duelCard.name=duels.who().name
  if(newlyOpen())prizeRun=finishState
  winChoachi()
  panel.innerHTML=(prizeRun&&prizeRun===finishState?menus.unlockedNote(unlocks.prizes):'')+duelPanel(duelCard)+finishBoard(state,board)
  panel.hidden=!panel.innerHTML
  if(vr&&screen==='results')headsetBoards()
}
// ---- Challenges between friends ----
function borrowCar(base){
  ownCar??=car
  car=getCar(base)
  readTimes()
}
// Leave whatever challenge is on, and give the driver their own car back.
function endDuel(){
  endRoam();endCup()
  backFromEvent()
  if(live){live.leave();live=null;view?.setRival()}
  duel=duelCard=null
  duelNote='';duelBusy=false
  if(ownCar){
    car=getCar(cars.find(c=>c.id===ownCar.id))
    readTimes()
    ownCar=null
  }
  if(own&&/[?&](reto|vivo)=/.test(location.search)){
    const url=new URL(location.href)
    url.searchParams.delete('reto');url.searchParams.delete('vivo')
    history.replaceState(null,'',url)
  }
}
async function checkDuelNews(){
  const badge=$('duelNews')
  if(!badge||!board.get('duelsSeen').at)return
  try{
    const n=duels.news(await duels.mine())
    if(badge.isConnected&&n){badge.textContent=n;badge.hidden=false}
  }catch{}
}
function readName(){
  const input=$('duelName')
  if(input)duels.rename(input.value)
  if(duels.who().name.length>=2)return true
  duelNote='Write your name first.'
  input?.focus()
  return false
}
function paintDuels(which=selected){
  const {car:entry,stage}=pick,list=ui.querySelector('.duelList')
  if($('duelName'))duels.rename($('duelName').value)
  page('duels',duelsScreen({car:entry,stage:stages[stage],name:duels.who().name,saved:duels.saved(entry,stages[stage])?.ms/1000,note:duelNote,busy:duelBusy,split:!pocket&&!lightMode}),which)
  if(list)ui.querySelector('.duelList').replaceWith(list)
}
async function openDuels(){
  endDuel()
  pick.car=car;pick.stage=stageIndex
  ui.innerHTML=''
  paintDuels(0)
  const {at=0}=board.get('duelsSeen')
  let html
  try{
    const list=await duels.mine()
    html=duelList(list,duels,at)
    duels.see(list)
  }catch(error){html=`<p class="boardNote">${duelTrouble(error)}</p>`}
  if(screen==='duels')ui.querySelector('.duelList').innerHTML=html
}
function turnPick(what,step){
  const list=fleet()
  if(what==='car')pick.car=getCar(list[(list.findIndex(c=>c.id===pick.car.id)+step+list.length)%list.length])
  else pick.stage=(pick.stage+step+timedStages.length)%timedStages.length
  duelNote=''
  paintDuels(what==='car'?0:1)
}
// Run something that needs the service, with the note under the form.
async function duelWork(paint,work){
  if(duelBusy)return
  duelNote='';duelBusy=true
  paint()
  try{await work()}
  catch(error){
    if(!error.code)console.error(error)
    duelNote=duelTrouble(error)
  }finally{
    duelBusy=false
    if(duelNote)paint()
  }
}
const during=(kind,paint)=>()=>{if(screen===kind)paint()}
function sendDuel(){
  if(!readName())return paintDuels()
  const stage=stages[pick.stage],entry=pick.car
  return duelWork(during('duels',paintDuels),async()=>{
    const made=await duels.create(entry,stage,duels.saved(entry,stage))
    if(screen==='duels')showDuel(made)
  })
}
function driveDuel(){
  if($('duelName'))duels.rename($('duelName').value)
  const base=cars.find(c=>c.id===pick.car.id)
  // A new driver may keep this car. A challenge sent from the finish needs it.
  if(base.id!==car.id)borrowCar(base)
  duel=null;full=false;times=[];carry=null
  stageIndex=pick.stage
  load()
}
function showDuel(found,keep){
  const index=stages.indexOf(duels.stageOf(found.stage)),base=board.carOf(found.car)
  if(index<0||!base)return page('duel',messageScreen('Challenge','This challenge is from another version of the game. Reload the page.'))
  if(base.id!==car.id)borrowCar(base)
  stageIndex=index
  vehicle=tape=null
  found.index=index
  duel={found,rival:null,pick:found.runs.find(run=>keep&&run.at===keep.at&&run.ms===keep.ms&&!run.mine)||firstRival(found)}
  duelCard=null
  paintDuel(0)
}
function paintDuel(which=selected){
  if($('duelName'))duels.rename($('duelName').value)
  const {found,pick:rival}=duel
  page('duel',duelScreen({duel:found,stage:stages[stageIndex],car,rival,name:duels.who().name,link:duels.link('reto',found.id),note:duelNote,busy:duelBusy}),which)
}
async function openDuel(id){
  if(!['duels','results','home'].includes(screen))return
  endDuel()
  page('duel',openingScreen())
  try{
    const found=await duels.open(id)
    if(screen==='duel')showDuel(found)
  }catch(error){
    if(screen==='duel')page('duel',messageScreen('Challenge',duelTrouble(error)))
  }
}
function raceDuel(){
  if(!readName())return paintDuel()
  return duelWork(during('duel',paintDuel),async()=>{
    const ghost=await duels.ghost(duel.found,duel.pick)
    if(screen!=='duel')return
    duel.rival=ghost
    full=false;times=[];carry=null
    load()
  })
}
// The finish of a single stage: answer the challenge, or offer to send one.
function settleDuel(){
  const run=duels.driven(vehicle,tape)
  duelCard=null
  if(duel){
    duelCard={kind:'answer',id:duel.found.id,rival:duel.rival,run,ms:Math.round(vehicle.time*1000),busy:true}
    answerDuel()
  }else if(run&&board.online!==false)duelCard={kind:'offer',run,stage:vehicle.track,car,name:duels.who().name}
}
async function answerDuel(){
  const card=duelCard,{found}=duel
  Object.assign(card,{busy:true,note:''})
  try{
    if(!card.run)throw Object.assign(Error('No line'),{status:422})
    const after=await duels.answer(found,card.run)
    if(duel?.found===found)duel.found=Object.assign(after,{index:found.index})
  }catch(error){card.note=duelTrouble(error)}
  card.busy=false
  if(duelCard===card)paintFinishBoard()
}
async function offerDuel(){
  const card=duelCard
  if(card?.kind!=='offer'||card.busy)return
  if(!readName()){card.note=duelNote;return paintFinishBoard()}
  Object.assign(card,{busy:true,note:''})
  paintFinishBoard()
  try{
    const made=await duels.create(card.car,card.stage,card.run)
    Object.assign(card,{kind:'made',id:made.id,link:duels.link('reto',made.id),name:duels.who().name,ms:card.run.ms})
  }catch(error){card.note=duelTrouble(error)}
  card.busy=false
  if(duelCard===card)paintFinishBoard()
}
async function copyLink(){
  const field=ui.querySelector('.shareLink')
  try{await navigator.clipboard.writeText(field.value);toast('Link copied')}
  catch{field.focus();field.select();toast(document.execCommand('copy')?'Link copied':'Copy the link by hand')}
}
function shareLink(text){
  navigator.share({text,url:ui.querySelector('.shareLink').value}).catch(()=>{})
}

function createRoom(){
  if(!readName())return paintDuels()
  return duelWork(during('duels',paintDuels),async()=>{
    const room=await duels.openRoom(surprise.raced(pick.car),stages[pick.stage])
    if(screen==='duels')enterRoom(room)
  })
}
async function openRoomLink(id){
  endDuel()
  page('duel',openingScreen())
  try{
    const room=await duels.look(id)
    if(screen!=='duel')return
    if(room.side)return enterRoom(room)
    duel={room}
    paintInvite()
  }catch(error){
    if(screen==='duel')page('duel',messageScreen('Live race',duelTrouble(error)))
  }
}
function paintInvite(){
  if($('duelName'))duels.rename($('duelName').value)
  const {room}=duel,race=readRoom(room.stage),stage=race?circuitOf(race):duels.stageOf(room.stage),entry=board.carOf(room.car)
  if(!stage||!entry)return page('duel',messageScreen('Live race','This challenge is from another version of the game. Reload the page.'))
  page('duel',inviteScreen({room,stage,car:getCar(entry),index:stages.indexOf(stage),name:duels.who().name,note:duelNote,busy:duelBusy,facts:race&&cupFacts(race)}))
}
function joinRoom(){
  if(!readName())return paintInvite()
  const {room}=duel
  return duelWork(during('duel',paintInvite),async()=>{
    const seat=await duels.join(room.id,getCar(board.carOf(room.car)).livery.id)
    if(screen==='duel')enterRoom(seat)
  })
}
function enterRoom(room){
  const base=board.carOf(room.car),race=readRoom(room.stage),stage=race?null:duels.stageOf(room.stage)
  if(!base||!race&&!stage)return page('duel',messageScreen('Live race','This challenge is from another version of the game. Reload the page.'))
  if(base.id!==car.id)borrowCar(base)
  duel=null
  if(race)setUpCup(new Cup(race,car,cars.filter(c=>c.id!==surprise.truck?.id||c.id===base.id),{people:2,room:room.id}))
  else stageIndex=stages.indexOf(stage)
  full=false;times=[];carry=null;vehicle=tape=null
  joinLive(room,cup?.track??stage)
}
function joinLive(room,track){
  const race=live=new LiveRace(new RoomLink({board,room}),{name:room[room.side].name,paint:car.livery.id,track,car})
  race.onChange=()=>{
    if(live!==race)return
    if(screen==='lobby')paintLobby()
    else if(screen==='versus')showVersus(selected)
    else if(screen==='cupEnd')showCupEnd(selected)
    else if(screen==='wait'&&race.phase==='lobby')paintLobby()
    else if(screen==='wait'&&(race.left||race.trouble==='lost'))paintLobby()
    else if(screen==='race'&&race.rivalResult&&!race.told){
      race.told=true
      feedback(race.rivalResult.ms?'Your friend finished   ·   '+menus.time(race.rivalResult.ms/1000):'Your friend is out of the race',4)
    }
  }
  race.onLoad=()=>{if(live===race)load()}
  race.onGo=()=>{
    if(live!==race)return
    race.told=false
    carry=null
    resetStage()
  }
  if(room.side==='host'){
    const url=new URL(location.href)
    url.search='?vivo='+room.id
    history.replaceState(null,'',url)
  }
  paintLobby()
  race.start()
}
function paintLobby(){
  const {link}=live
  page('lobby',lobbyScreen({live,stage:live.track,car,index:stageIndex,link:duels.link('vivo',link.id),name:live.name,facts:cup&&cupFacts(cup.pick)}),0)
}
function showVersus(which=0){
  page('versus',liveEnd(live,live.name),which)
}
// Keep a live race going whatever is on screen.
function runLive(){
  const {phase}=live
  if(cup&&phase==='done')return live.follow(vehicle)
  if(!live.racing)return
  live.drive(vehicle,tape,screen==='race'?()=>controls.read():null,settings)
  if(phase==='count'&&live.phase==='race'){
    if(screen==='count'){countCue(0);page('race');cueEnd=.68}
    else raceState='race'
  }
  if(live.phase!=='race'||screen==='race')return
  if(vehicle.finished)finish()
  else if(vehicle.retired)retireLive()
}
function retireLive(){
  // On a circuit nobody is out: back to the road with a sound car.
  if(cup)return mendCup()
  live.retire()
  showVersus()
}

// The game modes for one driver, behind the first button of the menu.
let greeted=false,modeAfterGreeting=0
function openModes(which=0){
  endDuel();endSplit();returnLocked()
  vehicle=tape=null;carry=null;results=''
  full=false;times=[]
  if(!greeted&&isWednesday()){
    greeted=true;modeAfterGreeting=which
    page('miata',miataScreen(menus.modesScreen()))
  }else page('modes',menus.modesScreen(),which)
}

// ---- Free Roam and NO VECI ----
function openRoam(wanted){
  endDuel();endSplit();returnLocked()
  vehicle=tape=null;carry=null;full=false
  const saved=get('roam')
  const mode=modes.includes(wanted)?wanted:'free'
  roamPick={way:ways(stages,mode).includes(saved.way)?saved.way:'norte-sur',mode,
    sky:skies.includes(saved.sky)?saved.sky:'stage',level:levels.includes(saved.level)?saved.level:'normal',from:saved.from}
  paintRoam(4)
}
const roamTrack=()=>stages.find(t=>t.id===roamPick.way)
function paintRoam(which=selected){
  page('roam',roamScreen({pick:roamPick,track:roamTrack(),car,best:get(bestKey(roadOf(roamTrack()))),last:legs(stages).length,done:roamPick.mode==='hesi'&&completed.road(roamTrack())}),which)
  if(roamPick.mode==='free')openMap(roamTrack,()=>{
    const from=placeOf(roamPick.way,roamPick.from).id
    return placesOf(roamPick.way).map(({id,name,s})=>({name,s,on:id===from,act:'roamFrom:'+id}))
  })
  else openMap(roamTrack,hesiPins,()=>{
    const road=roadOf(roamTrack()),legged=road==='choachi'
    // On a phone the numbers and the places along the road say enough.
    return {ends:!legged||!phone,frame:legged?legs(stages):
      // From the avenue the climb to Patios shows too.
      road==='avenue'?stages.filter(t=>t===roamTrack()||t.id==='calle92-patios'):null}
  })
}
// NO VECI shows its whole road, with a number on every leg to press.
function hesiPins(){
  const list=legs(stages),there=roadOf(roamTrack()),avenue=stages.find(t=>t.id==='norte-sur'),climb=stages.find(t=>t.id==='calle92-patios')
  if(!list.length)return []
  const choachi={name:'Choachí',track:list[0],s:list[0].length/2,act:'roamWay:'+list[0].id}
  // The Séptima and Yerbabuena lie on maps of their own.
  if(there==='septima'||there==='yerbabuena')return []
  if(there==='avenue')return [choachi,{name:'Patios',track:climb,s:climb.length*.8,act:'roamWay:'+climb.id}]
  if(there==='patios')return [choachi,{name:'Circunvalar',track:avenue,s:avenue.length*.4,act:'roamWay:norte-sur'}]
  return [...list.map((track,i)=>({name:String(i+1),label:track.name,track,s:track.length/2,on:track===roamTrack(),act:'roamWay:'+track.id})),
    // Too close to the first leg for a finger.
    ...(phone?[]:[{name:'Circunvalar',track:avenue,s:avenue.length*.88,act:'roamWay:norte-sur'}])]
}
function turnRoamPick(what,step){
  const next=(list,now)=>list[(list.indexOf(now)+step+list.length)%list.length]
  if(what==='way')roamPick.way=next(ways(stages,roamPick.mode),roamPick.way)
  else if(what==='from'){
    const ids=placesOf(roamPick.way).map(place=>place.id)
    roamPick.from=next(ids,placeOf(roamPick.way,roamPick.from).id)
  }
  else if(what==='car'){
    const open=fleet().filter(c=>!padlocks.locked(c)),at=open.findIndex(c=>c.id===car.id)
    car=getCar(open[(at+step+open.length)%open.length])
    settings.carId=car.id;store('settings',settings)
    readTimes()
  }else roamPick[what]=next({sky:skies,level:levels}[what],roamPick[what])
  store('roam',roamPick)
  paintRoam()
}
function startRoam(){
  if(screen!=='roam')return
  goWide()
  const road=roadOf(roamTrack())
  roam={mode:roamPick.mode,road,hesi:new HesiScore(get(bestKey(road)).points||0),
    at:roamPick.mode==='free'?placeOf(roamPick.way,roamPick.from).s:0,trap:new SpeedTrap()}
  // Turning around keeps the sky the drive began with.
  chooseWeather(roamPick.sky,roamTrack())
  stageIndex=stages.indexOf(roamTrack())
  times=[];carry=null
  meter?.drive(roam.mode,road,car)
  load()
}
function setOffRoam(){
  const track=stages[stageIndex]
  vehicle=new Vehicle(track,car.dynamics,view.climate,view.world.course,car.livery)
  vehicle.recover(roam.at)
  vehicle.traffic=new Traffic(alongside(track),oncoming(stages,track),
    {density:roamPick.level,limit:standalone?.4:phone?.6:1,seed:Math.floor(Math.random()*2**32),bikes:roam.mode==='hesi',tow:roam.mode==='hesi'})
  vehicle.offset=vehicle.traffic.lane(0,roam.at,0)
  vehicle.traffic.populate(vehicle)
  roam.hesi.board(vehicle)
  roam.trap.board(vehicle)
  tape=new RallyTape()
  view.spray.clear();view.world.paths?.clear()
  view.chaseHeading=null;view.frame=0
  reference=null;countdown=0;lastSplit=stepBank=cueEnd=0
  $('hud').classList.remove('quiet')
  $('cue').textContent=''
  document.body.classList.add('roam')
  showHUD(vehicle,stageIndex,null)
  showRoamHud(roam)
  controls.clear()
  startGuide.start(controls,settings,true,!!vehicle.spec.exhaustBrake)
  showChoke()
  pads?.root.classList.toggle('manualGears',settings.transmission==='manual')
  raceState='race'
  page('race')
  loadingStep(null)
  lastFrame=performance.now()
  if(away())pause()
}
// The world is built around one carriageway. The end of the avenue, or the
// driver's wish to turn around, continues on the other from the same place.
function turnRoam(){
  if(!roam||!vehicle?.traffic)return
  if(roam.road==='choachi')return
  const {track,s}=turned(stages,vehicle.track,vehicle.traffic.focus[1])
  roam.at=s
  stageIndex=stages.indexOf(track)
  load()
}
// The road to Choachí goes on with the next leg. In the town the run is over.
function leaveLeg(){
  const next=nextLeg(stages,vehicle.track)
  if(next){roam.at=0;stageIndex=stages.indexOf(next);load();return}
  const run=roam.hesi.end()
  keepHesi(run)
  raceState='pause'
  hideRoamHud()
  page('roamEnd',roamArrival({run,hesi:roam.hesi}))
}
function mendRoam(){
  if(!['pause','race'].includes(screen)||!vehicle?.traffic)return
  keepHesi(roam.hesi.end())
  mend(vehicle)
  vehicle.offset=vehicle.traffic.lane(0,vehicle.s,0)
  vehicle.traffic.clear(vehicle)
  roam.hesi.board(vehicle)
  roam.trap.board(vehicle)
  view.spray.clear();view.chaseHeading=null;view.frame=0
  tape.mark(vehicle)
  feedback('Car repaired')
  controls.clear();lastFrame=performance.now()
  if(screen!=='race'){audio.unlock();page('race')}
}
function keepHesi(run){
  if(run&&roam.mode==='hesi'&&board.keepScore(car,run,roam.road)&&board.pilot.id)board.syncScores(car,roam.road)
    .then(answer=>{if(answer)toast(say(`Place ${answer.all.place} in NO VECI`),2600)}).catch(()=>{})
  if(!run?.record||roam.mode!=='hesi')return
  store(bestKey(roam.road),{points:run.points,car:car.name})
  // After the news of its place on the board.
  for(const won of scores.won())setTimeout(()=>toast(say(`${won.name} unlocked!`),4200),2800)
}
function runRoam(){
  const {traffic}=vehicle,near=traffic.passes.filter(pass=>pass.id>(roam.heard??0))
  if(roam.traffic!==traffic){roam.traffic=traffic;roam.heard=traffic.serial}
  else for(const pass of near){roam.heard=pass.id;passing(audio,settings,pass)}
  const seen=roam.trap.update(vehicle)
  if(seen==='ahead')trapCall(trapAhead(marks[0]),{time:3200})
  else if(seen)readTrap(seen)
  if(roam.mode!=='hesi')return
  for(const event of roam.hesi.update(vehicle)){
    if(event.kind==='crash'){
      const kind=event.heavy?'wreck':'knock'
      shout(shouter.say(kind),kind)
      if(!event.points)continue
      keepHesi(event)
      call(say('Crash!')+' '+points(event.points)+(event.record?' · '+say('New record'):''),'crash')
    }else{
      if(event.cheer)shout(shouter.say('praise'))
      call(say(event.oncoming?'Oncoming!':event.name)+' +'+points(event.points),event.close?'close':'')
    }
  }
  // Nobody sees the radar of the page from inside a headset.
  drawRoamHud(roam,vr?null:vehicle)
}
// A speed camera took a picture.
function readTrap(reading){
  const best=board.bestReading(car,reading.way),fresh=board.keepReading(car,reading)
  view.city?.cameras.fire(reading.way)
  shutter(audio,settings)
  trapCall(trapReading(reading,best,fresh&&!board.pilot.id?'Sign up in the rankings to publish it':''),{kind:reading.speed>best?'record':'',flash:true,time:6000})
  if(fresh&&board.pilot.id)board.syncReadings(car).then(answer=>{
    const note=$('trapNote')
    if(answer&&roam&&note)note.textContent=`Place ${answer.all.place} among the Valientes`
  }).catch(()=>{})
}
function endRoam(){
  if(!roam)return
  keepHesi(roam.hesi.end())
  roam=null
  chooseWeather()
  hideRoamHud()
  hideTrap()
  document.body.classList.remove('roam')
  view?.setTraffic()
}

// ---- Circuitos de Carreras ----
function openCup(){
  endDuel();endSplit();returnLocked()
  vehicle=tape=null;carry=null;full=false
  cupPick=readPick(get('cup'))
  paintCup(7)
}
const ownLap=circuit=>{const [best]=board.localLaps(circuit);return best&&{time:best.ms/1000,car:board.carOf(best.car).name}}
function paintCup(which=selected){
  page('cup',cupScreen({pick:cupPick,car,fleet:fleet(),best:ownLap(circuitOf(cupPick)),done:completed.circuit(circuitOf(cupPick))}),which)
  openMap(()=>circuitOf(cupPick))
}
function turnCupPick(what,step){
  if(what==='car'){
    const open=fleet().filter(c=>!padlocks.locked(c)),at=open.findIndex(c=>c.id===car.id)
    car=getCar(open[(at+step+open.length)%open.length])
    settings.carId=car.id;store('settings',settings)
    readTimes()
  }else cupPick=turnCup(cupPick,what,step)
  store('cup',cupPick)
  paintCup()
}
function startCup(){
  if(screen!=='cup')return
  goWide()
  setUpCup(new Cup(cupPick,car,fleet()))
  if(!pocket&&!cupAudio){cupAudio=new Sound();cupAudio.unlock();updateButtons()}
  load()
}
function setUpCup(next){
  cup=next
  chooseWeather(skyFor(cup.pick),cup.circuit)
  times=[];carry=null
  document.body.classList.add('cup')
}
// ---- A race on a circuit with a friend ----
function openCupFriends(){
  if(screen!=='cup'){
    endDuel();endSplit();returnLocked()
    vehicle=tape=null;carry=null;full=false
    cupPick=readPick(get('cup'))
  }
  duelNote=''
  paintCupFriends(0)
}
function paintCupFriends(which=selected){
  if($('duelName'))duels.rename($('duelName').value)
  page('cupFriends',cupFriendsScreen({pick:cupPick,car,name:duels.who().name,note:duelNote,busy:duelBusy,split:!phone&&!lightMode}),which)
}
function createCupRoom(){
  if(!readName())return paintCupFriends()
  return duelWork(during('cupFriends',paintCupFriends),async()=>{
    const room=await duels.openCupRoom(surprise.raced(car),roomKey(cupPick))
    if(screen==='cupFriends')enterRoom(room)
  })
}
// What the shared field needs to know about the friend.
function friendInCup(){
  const race=live
  return {side:race.side,round:race.round,
    friend:{name:race.rival.name,car:getCar(car,race.rival.paint),pose:t=>race.rivalTrack?.pose(t)??null,
      result:()=>race.rivalResult??(race.left?{out:'left'}:null)},
    tell:(i,ms,laps)=>race.link.send({kind:'home',i,ms,laps,round:race.round})}
}
// The friend may be a lap away. Show the car where it is on this lap.
function friendPose(){
  const pose=live?.rivalResult&&cup?null:live?.rivalPose()
  return pose&&cup?{...pose,s:vehicle.s+vehicle.traffic.between(vehicle.s,pose.s)}:pose
}
function mendCup(){
  vehicle.traffic.putBack(vehicle)
  view.spray.clear();view.chaseHeading=null;view.frame=0
  tape.mark(vehicle)
}
function lineUpCup(){
  vehicle=new Vehicle(cup.track,car.dynamics,view.climate,view.world.course,car.livery)
  cup.board(vehicle,view.climate,view.world.course,live&&friendInCup())
  if(live)live.field=cup.field
  // Six cars take six times the memory of one.
  tape=new RallyTape(pocket?120:600)
  reference=null;lastSplit=stepBank=cueEnd=0;countdown=3
  $('hud').classList.remove('quiet')
  showHUD(vehicle,0,null)
  $('routelabel').textContent=say(cup.circuit.name)
  $('timingSub').textContent=''
  showCupHud(cup)
  drawCupHud(cup,cup.status(vehicle),vehicle)
  controls.clear()
  startCountdown()
}
function runCup(dt){
  const status=cup.status(vehicle)
  drawCupHud(cup,status,vehicle)
  if(vehicle.splits.length>lastSplit){
    const {splits}=vehicle,lap=splits[lastSplit]-(splits[lastSplit-1]??0)
    lastSplit=splits.length
    feedback((lastSplit===cup.track.laps-1?'Last lap':'Lap '+(lastSplit+1))+'   ·   '+menus.time(lap),3.2)
    if(lastSplit===cup.track.laps-1)audio.ui('count')
  }
  // The engine of the nearest rival, from where the driver is.
  if(!cupAudio)return
  let next=null,least=48
  for(const d of vehicle.traffic.drivers){
    const away=Math.abs(vehicle.traffic.between(vehicle.s,d.v.s))
    if(!d.gone&&away<least){least=away;next=d}
  }
  if(!next)return cupAudio.stop()
  if(cup.heard!==next.id){cup.heard=next.id;cupAudio.stop()}
  const ahead=vehicle.traffic.between(vehicle.s,next.v.s),aside=next.v.offset-vehicle.offset,distance=Math.max(2,Math.hypot(ahead,aside))
  cupAudio.update(next.v,next.car.sound,2,{distance,radial:(vehicle.u-next.v.u)*ahead/distance,front:-ahead/distance,pan:aside/distance,
    listener:{track:vehicle.track,s:vehicle.s,offset:vehicle.offset,yaw:vehicle.yaw,cover:1}})
}
function recoverCup(){
  if(screen==='pause')resume()
  if(screen!=='race')return
  mendCup()
  feedback('Road recovery')
}
function finishCup(){
  completed.raced(cup.circuit)
  const best=vehicle.traffic.log.finish(vehicle)
  cup.record=!!best&&board.keepLap(car,cup.circuit,best)
  cup.note=''
  live?.finish(vehicle.time,[...vehicle.splits,vehicle.time].map(t=>Math.round(t*1000)))
  if(circuitWin.win(cup.status(vehicle).place,cup.pick.level))prizeDue={car:circuitWin.prizes[0],won:'circuit'}
  // With a friend the rivals go on running here, so the prize waits for the menu.
  if(prizeDue&&!live)showPrize()
  else{audio.ui('watch');showCupEnd()}
  if(cup.record)publishLap(cup,car)
}
// The lap goes up on its own once the driver is on the board.
async function publishLap(race,entry){
  let note=''
  try{
    if(board.pilot.id){
      const answer=await board.syncLaps(race.circuit,entry)
      if(answer)note=`<span>Place ${answer.all.place} overall</span> · <span>Place ${answer.car.place}</span> <span lang="und">${entry.name}</span>`
    }else{
      const rows=await board.laps(race.circuit),[mine]=board.localLaps(race.circuit,entry)
      note=`<span>${rows.length<300?`This time would be place ${rows.filter(row=>row.ms<=mine.ms).length+1}`:'Sign up in the rankings to publish it'}</span>`
    }
  }catch(error){if(error.status===422)note=`<span>${refusalText(error)}</span>`}
  race.note=note
  if(cup===race&&$('cupNote'))$('cupNote').innerHTML=note
}
function showCupEnd(which=0){
  cup.shown=''
  results=cupEnd(cup,vehicle,vehicle.traffic.standings(vehicle),cup.record,live)
  page('cupEnd',results,which)
}
function paintCupEnd(){
  const body=$('cupRows')
  if(!body)return
  const rows=vehicle.traffic.standings(vehicle),state=rows.map(row=>row.you?'y':row.driver.id+(row.done===null?'':'!'+Math.round(row.done*1000))+(row.out?'x':'')).join()
  if(state===cup.shown)return
  cup.shown=state
  body.innerHTML=cupTable(cup,rows)
}
// The others come home while the table is on screen, faster than they drive.
function runCupEnd(dt){
  const field=vehicle.traffic
  if(live&&!live.canHurry)return paintCupEnd()
  if(field.settled)return live&&paintCupEnd()
  const until=performance.now()+9
  while(!field.settled&&performance.now()<until)for(let i=0;i<20&&!field.settled;i++)field.advance(vehicle)
  paintCupEnd()
}
function endCup(){
  if(!cup)return
  cup=null
  chooseWeather()
  hideCupHud()
  cupAudio?.stop()
  document.body.classList.remove('cup')
  view?.setField()
}

// ---- Split screen ----
const sameStage=()=>stages[twoUp.stage]
function openSplit(race=null){
  endDuel()
  controls.poll()
  const saved=get('split'),listed=id=>cars.find(c=>c.id===id)
  const first=getCar(listed(saved.cars?.[0])||pick.car||car),second=getCar(listed(saved.cars?.[1])||first)
  twoUp={race,stage:pick.stage,stacked:!!saved.stacked,cars:[inLivery(first,saved.paints?.[0]??first.livery.id),inLivery(second,saved.paints?.[1]??second.livery.id)],seats:null}
  tellApart(1)
  controls.share(()=>false)
  controls.poll()
  twoUp.seats=keepSeats(saved.seats,controls.pads||[])
  paintSplit(8)
}
// Two equal cars would be hard to tell apart.
function tellApart(which){
  const [a,b]=twoUp.cars
  if(a.id===b.id&&a.livery.id===b.livery.id)twoUp.cars[which]=stepLivery(twoUp.cars[which],1)
}
function paintSplit(which=selected){
  twoUp.pads=(controls.pads||[]).map(pad=>pad.index).join()
  page('split',splitScreen({stage:sameStage(),stacked:twoUp.stacked,cars:twoUp.cars,seats:twoUp.seats,race:twoUp.race}),which)
}
function keepSplit(){
  const {cars:chosen,seats,stacked}=twoUp
  store('split',{cars:chosen.map(c=>c.id),paints:chosen.map(c=>c.livery.id),seats,stacked})
}
// A gamepad shows up in the browser when someone presses a button on it.
function watchPads(){
  const now=(controls.pads||[]).map(pad=>pad.index).join()
  if(now===twoUp.pads)return
  const more=now.length>twoUp.pads.length
  twoUp.seats=more?firstSeats(controls.pads):keepSeats(twoUp.seats,controls.pads||[])
  paintSplit()
}
function turnSplit(what,step){
  const i=+what.at(-1)
  if(what==='stage')twoUp.stage=pick.stage=(twoUp.stage+step+timedStages.length)%timedStages.length
  else if(what==='layout')twoUp.stacked=!twoUp.stacked
  else if(what.startsWith('car')){
    const list=fleet()
    twoUp.cars[i]=getCar(list[(list.findIndex(c=>c.id===twoUp.cars[i].id)+step+list.length)%list.length])
    tellApart(i)
  }else if(what.startsWith('paint')){
    twoUp.cars[i]=stepLivery(twoUp.cars[i],step)
    const [a,b]=twoUp.cars
    if(a.id===b.id&&a.livery.id===b.livery.id)twoUp.cars[i]=stepLivery(twoUp.cars[i],step)
  }else{
    const choices=seatChoices(controls.pads||[]),at=choices.indexOf(twoUp.seats[i])
    twoUp.seats=takeSeat(twoUp.seats,i,choices[(at+step+choices.length)%choices.length],controls.pads||[])
  }
  keepSplit()
  paintSplit([...ui.querySelectorAll('[data-option]')].findIndex(row=>row.dataset.pick===what))
}
async function loadSplit(){
  if(screen!=='split')return
  keepSplit()
  const {seats,stacked,race:wanted}=twoUp,entries=twoUp.cars.map(car=>surprise.raced(car))
  if(wanted)setUpCup(new Cup(wanted,entries[0],fleet(),{people:2}))
  const track=cup?.circuit??sameStage()
  page('loading',menus.loadingScreen(track,twoUp.stage,twoUp.cars[0]))
  music.prepare('race')
  await tick();await tick()
  let phase='car'
  try{
    vehicle=tape=null
    await view.setRival()
    await view.setCar(entries[0])
    view.custom=settings.detail;view.strain=settings.strain
    await view.setSplit(entries[1],stacked)
    phase='stage'
    await view.setField(cup?cup.rivals.map(car=>({car})):null)
    await view.race(track)
    if(screen!=='loading')return
    if(!duoAudio){
      duoAudio=new Sound()
      duoAudio.unlock()
      updateButtons()
    }
    const lean=stacked?0:.5
    audio.lean=-lean;duoAudio.lean=lean
    const race=new SplitRace({track:cup?.track??track,cup,climate:view.climate,course:view.world.course,
      entries:entries.map((car,i)=>({car,seat:new Seat(seats[i],controls)}))})
    duo={race,hud:new SplitHud($('halves'),race,stacked),rumble:seats.map(()=>new WheelFeedback())}
    document.body.classList.add('split')
    controls.share(duoPad)
    startDuo()
  }catch(e){failed(e,phase)}
}
function startDuo(){
  if(!duo)return
  duo.race.reset()
  view.split.reset()
  controls.clear()
  page('duo')
  duo.hud.cue(3);audio.ui('count')
  duo.cueEnd=0
  drawDuo(0)
  duo.hud.draw()
  for(const {car} of duo.lanes??[])meter?.drive('split',cup?cup.circuit.id:duo.race.track.id,car)
  lastFrame=performance.now()
  if(document.hidden)pauseDuo()
}
function endSplit(){
  if(!twoUp&&!duo)return
  duo=null;twoUp=null
  $('halves').innerHTML=''
  document.body.classList.remove('split')
  controls.share()
  audio.lean=0
  audio.stop();duoAudio?.stop()
  if(view?.split){view.setSplit();fitView()}
}
function pauseDuo(){
  if(screen==='duo')page('duoPause',splitPause(duo.race.track,duo.race.racing,!!cup))
}
function resumeDuo(){
  if(!duo)return
  controls.clear();lastFrame=performance.now();audio.unlock()
  page('duo')
}
function duoAct(act,lane){
  if(act==='pause')pauseDuo()
  else if(act==='view')lane.mode=lane.mode===2?1:2
  else if(act==='recover')duo.race.recover(lane)
  else if(act==='choke'&&lane.vehicle.spec.exhaustBrake){
    lane.vehicle.choke=!lane.vehicle.choke
    duo.race.say(lane,'Exhaust brake · '+(lane.vehicle.choke?'On':'Off'),1.1)
  }
}
function duoPad(index,button){
  if(screen!=='duo')return false
  for(const lane of duo.race.lanes)duoAct(lane.seat.press(button,index),lane)
  return true
}
// Returns whether the key belongs to one of the drivers.
function duoKey(code){
  if(code==='Escape'||code==='KeyP'){pauseDuo();return true}
  let used=false
  for(const lane of duo.race.lanes){
    const act=lane.seat.press(code)
    if(act){duoAct(act,lane);used=true}
  }
  return used||!['KeyF','KeyM','KeyN','KeyI'].includes(code)
}
function drawDuo(dt,realTime=0){
  const {lanes}=duo.race
  for(const lane of lanes){
    lane.shot=lane.seat.behind&&!lane.result?lookBack(lane.mode):null
    if(lane.back){lane.back=false;view.split.reset(lanes.indexOf(lane))}
  }
  view.split.draw(lanes,dt,settings.shake,realTime)
}
function runDuo(dt){
  const {race,hud,rumble}=duo
  if(race.racing){
    race.advance(dt,settings)
    if(duo.cueEnd&&race.lanes[0].vehicle.elapsed+race.lanes[1].vehicle.elapsed>duo.cueEnd){hud.cue('');duo.cueEnd=0}
  }else{
    const n=race.count(dt)
    if(n!==null){
      hud.cue(n||'GO',!n);audio.ui(n?'count':'green')
      if(!n)duo.cueEnd=1.36
    }
  }
  race.lanes.forEach((lane,i)=>{
    const sound=i?duoAudio:audio
    if(lane.result)sound.stop()
    else{
      sound.update(lane.vehicle,lane.car.sound,lane.mode)
      if(race.racing)rumble[i].input(lane.seat.pad,lane.vehicle,settings.vibration,performance.now())
    }
  })
  drawDuo(dt,dt)
  hud.draw()
  if(!race.over)duo.finishAt=0
  else if(!(duo.finishAt||=performance.now()+1600)||performance.now()>duo.finishAt){
    audio.ui('watch')
    page('duoEnd',splitEnd(race))
  }
}

// The rivals come home while the result is on screen.
function runDuoEnd(){
  const {race}=duo,{field}=race,body=$('cupRows')
  if(!field.settled){
    const until=performance.now()+9
    while(!field.settled&&performance.now()<until)for(let i=0;i<20&&!field.settled;i++)field.advance(null)
  }
  const html=cupTable(race.cup,field.standings())
  if(body&&body.dataset.shown!==html){body.dataset.shown=html;body.innerHTML=html}
}

function openBoard(which){
  const tables=boardList(stages),at=stage=>tables.findIndex(t=>t.stage===stage)
  boardOrigin={screen,selected,full}
  const ofRoad=road=>tables.findIndex(t=>t.road===road),ofCircuit=circuit=>tables.findIndex(t=>t.circuit===circuit)
  if(screen==='results'){boardStage=at(vehicle.track);boardCar=null}
  else if(screen==='stages')boardStage=at(stages[stageIndex])
  else if(screen==='roam')boardStage=which==='traps'?tables.findIndex(t=>t.kind===which&&t.way===(siteOf(traps[roamTrack().id]?.way)??'chapinero')):ofRoad(roadOf(roamTrack()))
  else if(screen==='roamEnd'){boardStage=ofRoad('choachi');boardOrigin.html=ui.innerHTML}
  else if(screen==='cup')boardStage=ofCircuit(circuitOf(cupPick))
  else if(screen==='cupEnd'){boardStage=ofCircuit(cup.circuit);boardCar=null}
  paintBoard()
}
function paintBoard(){
  pilotEdit=null
  page('board',boardScreen(stages,boardStage,boardCar),boardStage-boardSpan(stages,boardNow().kind).from)
  document.querySelector('.boardStages .selected')?.scrollIntoView({block:'nearest'})
  loadBoard()
}
const boardNow=()=>boardList(stages)[boardStage]
// Another of the four lists. Each one opens where it was left.
const boardLast={}
function turnBoard(kind,last=false){
  if(!boardKinds.some(([k])=>k===kind))return
  const {from,count}=boardSpan(stages,kind)
  boardLast[boardNow().kind]=boardStage
  boardStage=last===true?from+count-1:last===0?from:boardLast[kind]??from
  paintBoard()
}
function stepBoard(delta,edge){
  const at=boardKinds.findIndex(([kind])=>kind===boardNow().kind)
  audio.ui('select')
  turnBoard(boardKinds[(at+delta+boardKinds.length)%boardKinds.length][0],edge)
}
async function loadBoard(){
  if(vr)vr.reading=null
  const turn=++boardTurn,table=boardNow(),by=measure(table.kind)
  ui.querySelector('.boardCar').innerHTML=boardTabs(boardCar)
  const rows=html=>{
    if(turn!==boardTurn||screen!=='board')return false
    ui.querySelector('.boardRows').innerHTML=html
    return true
  }
  boardOwn=null
  rows(`<p class="boardNote">${by.loading}</p>`)
  try{
    // Runs finished without a connection go up first.
    if(board.pilot.id)for(const [kind] of boardKinds)if(measure(kind).pending(board).length)await measure(kind).sync(board).catch(()=>{})
    const each=boardCar==='each'
    const [list,mine]=await Promise.all([by.fetch(board,table,boardCar),by.place(board,table,each?null:boardCar)])
    if(!rows(each?carRows(list,board,by):boardRows(list,board,by)))return
    boardOwn=mine
    ui.querySelector('.mine')?.scrollIntoView({block:'nearest'})
  }catch{
    const one=boardCar==='each'?null:boardCar
    if(!rows(localRows(by.local(board,table,one),board,by)))return
  }
  paintPilot()
}
function paintPilot(){
  if(newlyOpen())toast('Fast cars unlocked!')
  winChoachi()
  const panel=ui.querySelector('.boardMine')
  if(panel)panel.innerHTML=board.online?boardMine(board,boardOwn,pilotEdit||{},measure(boardNow().kind)):''
}
// A step along general, by car and each car, or the name of one of them.
function turnBoardCar(to){
  const choices=[null,'each',...fleet()]
  boardCar=to==='all'?null:to==='each'?to:cars.find(c=>c.id===to)??
    choices[(choices.indexOf(boardCar)+Number(to)+choices.length)%choices.length]
  loadBoard()
}
function closeBoard(){
  const {screen:from,selected}=boardOrigin
  boardTurn++
  if(from==='results'&&(finishPhoto||vr)){
    page('results',results,selected)
    finishPhoto?.draw()
  }else if(from==='stages')startMenu(boardOrigin.full,boardNow().stage?stages.indexOf(boardNow().stage):stageIndex)
  else if(from==='roam')paintRoam(selected)
  else if(from==='roamEnd')page('roamEnd',boardOrigin.html,selected)
  else if(from==='cup')paintCup(selected)
  else if(from==='cupEnd'&&cup)showCupEnd(selected)
  else home(menus.homeIndex('board'))
}
// ---- The leaderboards from inside a headset ----
// A driver without a nickname whose runs wait on this device.
const unsigned=()=>own&&board.online!==false&&!board.pilot.id&&boardKinds.some(([kind])=>measure(kind).pending(board).length)
// Reading a table: -1 is the line that publishes, and the rest its rows.
let naming=null
function readRows(to){
  const rows=ui.querySelectorAll('.boardRows tbody tr'),first=ui.querySelector('.boardMine form')?-1:0
  ui.querySelector('.reading')?.classList.remove('reading')
  if(to===null||!rows.length&&first===0)return vr.reading=null
  vr.reading=Math.max(first,Math.min(rows.length-1,to))
  rows[vr.reading]?.classList.add('reading')
}
function askName(){
  if(!unsigned())return
  naming={from:screen,selected,html:ui.innerHTML,text:board.pilot.name||duels.who().name||'',busy:false,note:''}
  paintName(naming.text?nameKeys.length-1:10)
}
function paintName(at){
  const kind=naming.from==='board'?boardNow().kind:naming.from==='results'?'stage':naming.from==='cupEnd'?'laps':'hesi'
  page('vrName',nameScreen(naming.text,naming.busy?'Publishing…':naming.note||measure(kind).notice,measure(kind).publish),at)
}
function leaveName(){
  const {from,selected,html}=naming
  naming=null
  if(from==='board')paintBoard()
  else if(from==='results')page('results',results,selected)
  else if(from==='pause')page('pause',pauseMenu(),selected)
  else if(from==='cupEnd'&&cup)showCupEnd(selected)
  else if(from==='roamEnd')page('roamEnd',html,selected)
  else home()
}
async function typeName(act){
  const mine=naming
  if(!mine||mine.busy)return
  mine.note=''
  if(act!=='send'){mine.text=typeKey(mine.text,act);return paintName(selected)}
  mine.busy=true
  paintName(selected)
  try{
    const state=mine.from==='results'?finishState:null
    const answer=await board.signUp(mine.text,'',state?.stage,state?.car)
    if(state)Object.assign(state,answer?.all?{kind:'placed',answer,model:state.car.name}:{kind:'none'})
    if(naming!==mine)return
    toast('Published')
    leaveName()
  }catch(error){
    mine.note=refusalText(error)
  }finally{
    mine.busy=false
    if(naming===mine&&screen==='vrName')paintName(selected)
  }
}
// The coffee is offered in the menu and after a race. Either way the driver
// returns to the same place.
let tipOrigin=null
function closeTip(){
  const {screen:from,selected}=tipOrigin
  if(from==='results'&&(finishPhoto||vr)){
    page('results',results,selected)
    finishPhoto?.draw()
  }else if(from==='duoEnd'&&duo){
    page('duoEnd',splitEnd(duo.race),selected)
    drawDuo(0)
  }else home(selected)
}
document.addEventListener('submit',async e=>{
  const form=e.target.closest('.pilotForm')
  if(!form)return
  e.preventDefault()
  const button=form.querySelector('[type=submit]'),note=form.querySelector('.formNote')
  if(button.disabled)return
  button.disabled=true
  const {name,x}=Object.fromEntries(new FormData(form)),state=finishState
  try{
    if(screen==='results'){
      const answer=await board.signUp(name,x,state.stage,state.car)
      Object.assign(state,answer?.all?{kind:'placed',answer,model:state.car.name}:{kind:'none'})
      paintFinishBoard()
    }else{
      await board.signUp(name,x)
      pilotEdit=null
      if(screen==='board')loadBoard()
    }
  }catch(error){
    note.textContent=refusalText(error)
    note.classList.add('wrong')
  }finally{button.disabled=false}
})
// Browsers only allow sound after a key or a click.
// Safari counts the end of a touch, not its start.
for(const type of ['pointerdown','touchend','keydown'])
  window.addEventListener(type,()=>{audio.unlock();music.level()},{once:true})
function details(){
  if(screen!=='results'||!full)return
  const active=ui.querySelector('.resultsPage').classList.toggle('showSectors')
  $('footer').querySelector('[data-act="details"] span').textContent=active?'Rally times':'Stage sectors'
}
const drivingNote={auto:'Auto: Arcade with keys or a touch screen, Simulation with a controller or a wheel.',
  arcade:'Arcade: more help, a little less grip. Same leaderboards.',
  simulation:'Simulation: you brake, balance and catch the car yourself.'}
function adjust(name,dir){
  const rows=menus.rowsOf(screen),values=rows.find(row=>row[0]===name)[2]
  if(!values)return action(name)
  const now=sessionSettings()
  const next=values[(values.indexOf(now[name])+dir+values.length)%values.length]
  const part=name in detailChoices
  if(part||name==='quality'){
    detailOverride=null
    // Custom picks up from the preset it replaces.
    if(part||next==='custom'&&!settings.detail){
      settings.detail=Object.fromEntries(Object.keys(detailChoices).map(key=>[key,now[key]]))
    }
    if(part)settings.detail[name]=next
    settings.quality=part?'custom':next
    settings.strain=0
    if(view){
      fitView()
      if(vehicle&&previous==='pause')view.draw(vehicle,mode,0,settings.shake)
    }
  }else settings[name]=next
  if(name==='fps')$('fps').hidden=settings.fps!=='on'
  if(name==='blur'&&view)view.blur=settings.blur
  if(name==='frameLimit')pacer.limit=parseInt(next)||0
  if((name==='frameLimit'||name==='adaptive')&&view)fitView()
  if(name==='volume')settings.muted=false
  if(name==='language')setLanguage(settings.language)
  if(name==='steering')steerBy(next)
  if(name==='driving')toast(drivingNote[next],6000)
  if(name==='wheelTurn')controls.force.turnRange(parseInt(next))
  updateButtons();store('settings',settings)
  const idx=rows.findIndex(row=>row[0]===name)
  const scrolled=ui.firstElementChild?.scrollTop
  ui.innerHTML=menus.settingsScreen(sessionSettings(),screen);select(idx)
  ui.firstElementChild.scrollTop=scrolled
}
// Call it straight from a tap: an iPhone only shares its tilt then.
async function steerBy(kind){
  settings.steering=kind;store('settings',settings)
  const trouble=await pads.steer(kind)
  if(!trouble)return
  settings.steering='thumb';store('settings',settings)
  if(screen==='settings')ui.querySelector('[data-setting=steering] b').textContent='thumb'
  toast(trouble==='denied'?'No permission to use the tilt. Close the browser completely and open the game again.':
    'This phone does not share its tilt. The joystick stays on.',5200)
}
function askSteering(){
  const panel=$('steerChoice')
  panel.innerHTML=steeringChoice(settings.steering)
  panel.hidden=false
  panel.addEventListener('click',e=>{
    const kind=e.target.closest('[data-steer]')?.dataset.steer
    if(!kind)return
    panel.hidden=true
    audio.ui('confirm')
    steerBy(kind)
  })
}
function back(){
  if(screen==='error'){restartGame(false);return}
  if(screen==='vrName'){if(!naming.busy)leaveName();return}
  if(screen==='board'&&vr&&vr.reading!==null){readRows(null);return}
  if(screen==='board'){closeBoard();return}
  if(screen==='physics'){paintBoard();return}
  if(screen==='tip'){closeTip();return}
  if(screen==='duel'){if(duel&&duelOrigin==='duels')openDuels();else home();return}
  if(screen==='lobby'||screen==='wait'){home(menus.homeIndex('duels'));return}
  if(screen==='prize'){closePrize();return}
  if(screen==='miata'){openModes(modeAfterGreeting);return}
  if(screen==='versus'||screen==='duoEnd'||screen==='cupEnd')return
  if(screen==='cup'){openModes(menus.modeIndex('cup'));return}
  if(screen==='cupFriends'){openCup();return}
  if(screen==='split'){const back=twoUp.race;endSplit();back?openCupFriends():openDuels();return}
  if(screen==='roam'){openModes(menus.modeIndex('roam:'+roamPick.mode));return}
  if(screen==='duoPause'){resumeDuo();return}
  if(screen==='photo'){closePhoto();return}
  if(screen==='replay'){closeReplay();return}
  if(screen==='pause'){if(!vehicle?.retired)resume();return}
  if(screen==='graphics'||screen==='wheel'){
    page('settings',menus.settingsScreen(sessionSettings()),menus.settingsRows.findIndex(row=>row[0]===screen))
  }else if(screen==='settings'){
    if(previous==='pause')page('pause',pauseMenu(),menuBeforePause)
    else home(menus.homeIndex('settings'))
  }else if(screen==='controls'){
    if(returnTo==='pause')page('pause',pauseMenu())
    else if(returnTo==='settings')page('settings',menus.settingsScreen(sessionSettings()))
    else if(returnTo==='stages')startMenu(full,previewIndex)
    else home()
  }else if(screen==='garage'||screen==='brands')fromGrid?startMenu(full,previewIndex):home(menus.homeIndex('garage'))
  else if(screen==='stages'){if(own)openModes(menus.modeIndex(full?'rally':'trial'));else home(+full)}
  else if(screen==='duels')home(menus.homeIndex('duels'))
  else if(screen!=='loading')home()
}
function rememberPaint(next){
  car=next
  settings.liveries={...settings.liveries,[car.id]:car.livery.id}
  store('settings',settings)
  if($('paintReadout'))$('paintReadout').innerHTML=menus.paintReadout(car)
}
// Android turns the page sideways once it is fullscreen.
function goWide(){
  if(phone&&document.fullscreenEnabled&&!document.fullscreenElement)
    document.documentElement.requestFullscreen().then(()=>globalThis.screen.orientation?.lock?.('landscape')).catch(()=>{})
}
// The garage's first screen: the makers, with the last car seen of each one
// kept for when the driver comes back to it.
const lastOfBrand={}
function openBrands(){
  view.setAngle(0)
  page('brands',menus.brandScreen(car,fleet()),menus.brandIndex(car,fleet(),specials&&isSpecial(car)))
  ui.querySelector('.brands .selected')?.scrollIntoView({block:'nearest'})
}
function brandCar(name){
  const list=fleet().filter(c=>brandOf(c)===name)
  return list.find(c=>c.id===car.id)||list.find(c=>c.id===lastOfBrand[name])||list.find(c=>!padlocks.locked(c))||list[0]
}
// Up and down move between the rows on screen, however many columns fit.
function stepGrid(code){
  const list=[...ui.querySelectorAll('[data-option]')],across=code==='ArrowLeft'||code==='ArrowRight'
  // The headset lists them one under the other.
  const columns=vr?1:list.filter(b=>b.offsetTop===list[0].offsetTop).length
  const step=(code==='ArrowDown'||code==='ArrowRight'?1:-1)*(across?1:columns)
  document.activeElement?.blur()
  if(!across&&!list[selected+step])return
  select(selected+step,true)
  list[selected].scrollIntoView({block:'nearest'})
}
async function showCar(base,paint){
  if(!base)return
  const change=base.id!==car.id||!!paint&&paint!==car.livery.id
  if(!change&&screen==='garage')return
  repainting=true
  document.body.classList.add('fetching')
  try{
    if(change){
      const next=getCar(base,paint)
      await view.setCar(next)
      view.showroom(true)
      paint?rememberPaint(next):car=next
      if(!padlocks.locked(car)){settings.carId=car.id;store('settings',settings)}
      readTimes()
    }
    if(own)lastOfBrand[brandOf(car)]=car.id
    page('garage',menus.garageScreen(car,fleet(),view.fixed,padlocks,specials)+(change?sloganBanner(car):''))
  }catch(error){
    console.error(error)
    await view.setCar(car)
    view.showroom(true)
    toast('Could not load this car')
  }finally{repainting=false;document.body.classList.remove('fetching')}
}
async function action(act){
  if(!act||screen==='loading')return
  const [type,arg]=act.split(':')
  if(type==='light'||type==='reload'){restartGame(type==='light');return}
  if(repainting){
    // Queue relative steps against the requested colour. Slow texture
    // uploads need only build the final choice in a burst of key presses.
    if(paintTarget&&type==='cycle')paintTarget=stepLivery(paintTarget,Number(arg))
    if(paintTarget&&type==='paint')paintTarget=inLivery(paintTarget,arg)
    return
  }
  audio.unlock()
  if(!['sound','song','panel','stage'].includes(type)&&!(type==='angle'&&['6','8'].includes(arg))){
    audio.ui(type==='back'?'release':type==='paint'||type==='cycle'||type==='lamps'?'detent':'confirm')
  }
  switch(type){
    case 'skip':endFilm();break
    case 'trial':arg?turnZone(Number(arg)):startMenu(false);break
    case 'rally':startMenu(true);break
    case 'select':startMenu(full);break
    case 'stage':select(Number(arg),true);break
    case 'zone':if(screen==='stages'&&!full)turnZone(Number(arg));break
    case 'start':
      goWide()
      if(full)stageIndex=legOf(0);times=[];load();break
    case 'next':carry=legReport(vehicle);stageIndex=legOf(times.length);load();break
    case 'again':carry=null;duelCard=null;if(full)stageIndex=legOf(0);times=[];load();break
    case 'chooseCar':
    case 'garage':fromGrid=screen==='stages';load(true);break
    case 'brands':if(own&&screen==='garage')openBrands();break
    case 'brand':if(screen==='brands'){specials=false;await showCar(brandCar(arg))}break
    case 'specials':{
      if(screen!=='brands')break
      const list=specialsOf(fleet()),next=list.find(c=>sameSpecial(c,car))||list.find(c=>!padlocks.locked(c))||list[0]
      specials=true
      await showCar(next,next.livery.id)
      break
    }
    case 'angle':{
      if(screen!=='garage')break
      if(view.fixed===6&&+arg!==6)audio.stop()
      view.setAngle(+arg)
      panelSwitch()
      break
    }
    case 'panel':
      if(screen==='garage'){
        view.panels.toggle()
        panelSwitch()
      }
      break
    case 'lamps':
      if(screen==='garage'){
        view.switchLamps()
        lampSwitch()
      }
      break
    case 'cycle':
    case 'paint':{
      if(screen==='duels'){
        const base=pick.car,next=stepLivery(base,Number(arg))
        settings.liveries={...settings.liveries,[base.id]:next.livery.id}
        store('settings',settings)
        pick.car=next
        if(base.id===car.id)car=next
        paintDuels()
        break
      }
      if(screen==='roam'||screen==='cup'){
        const next=stepLivery(car,Number(arg))
        if(next!==car){rememberPaint(next);screen==='cup'?paintCup():paintRoam()}
        break
      }
      if(screen!=='garage'&&screen!=='stages')break
      const next=type==='cycle'?stepLivery(car,Number(arg)):inLivery(car,arg)
      if(next===car)break
      if(screen==='stages'){
        // prepare() loads only the final choice when entering a 3D view.
        rememberPaint(next)
        menus.previewLivery(ui,car)
        break
      }
      repainting=true
      paintTarget=next
      try{
        let applied
        do {
          applied=paintTarget
          await view.setCar(applied)
          view.showroom(true)
        }while(applied!==paintTarget)
        rememberPaint(applied)
        ui.querySelectorAll('.liveries button').forEach(button=>{
          button.setAttribute('aria-pressed',String(button.dataset.act==='paint:'+car.livery.id))
        })
        $('entryNumber').textContent='#'+car.number
        $('almanejoBadge')?.toggleAttribute('hidden',!isSpecial(car))
        ui.querySelector('.garageStats').innerHTML=menus.garageStats(car)
        $('benchEngine').textContent=car.engine+' · '+car.power
        $('specName').textContent=car.livery.family?car.era+' · '+car.livery.name:car.engineCode||car.livery.name
      }catch(error){
        console.error(error)
        await view.setCar(car)
        view.showroom(true)
        toast('Could not load this livery')
      }finally{repainting=false;paintTarget=null}
      break
    }
    case 'model':
    case 'car':{
      if(screen!=='garage')break
      const list=specials?specialsOf(fleet()):fleet(),base=type==='model'?list.find(c=>c.id===arg):
        list[(list.findIndex(c=>c.id===car.id)+Number(arg)+list.length)%list.length]
      await showCar(base,specials?base?.livery.id:undefined)
      break
    }
    case 'pause':pause();break
    case 'replay':openReplay();break
    case 'tape':replay?.key(arg);break
    case 'details':details();break
    case 'finishPhoto':finishPhoto?.camera.capture();break
    case 'photo':openPhoto();break
    case 'expose':photo?.camera.capture();break
    case 'clean':photo?.clean();break
    case 'dial':{
      const [id,step]=arg.split(',')
      photo?.change(id,Number(step))
      break
    }
    case 'retake':photo?.reset();break
    case 'back':back();break
    case 'prize':if(screen==='prize')closePrize();break
    case 'miata':if(screen==='miata')back();break
    case 'home':home();break
    case 'resume':resume();break
    case 'restart':if(roam)mendRoam();else if(!live)resetStage();break
    case 'recover':recover();break
    case 'service':{
      if(screen!=='pause')break
      const seconds=service(vehicle)
      if(!seconds)break
      if(raceState==='race')tape.mark(vehicle)
      view.spray.clear();view.chaseHeading=null;view.frame=0
      feedback('Roadside service   +'+seconds+' s',2.4)
      resume()
      break
    }
    case 'settings':
      previous=screen;menuBeforePause=selected;page('settings',menus.settingsScreen(sessionSettings()));break
    case 'graphics':page('graphics',menus.settingsScreen(sessionSettings(),'graphics'));break
    case 'wheel':page('wheel',menus.settingsScreen(sessionSettings(),'wheel'));break
    case 'wheelSetup':case 'wheelHand':case 'wheelConnect':wheelPanel?.open({wheelSetup:'setup',wheelHand:'hand'}[type]||'force');break
    case 'controls':returnTo=screen==='graphics'||screen==='wheel'?'settings':screen;page('controls',menus.controlsScreen());break
    case 'duels':duelOrigin='duels';openDuels();break
    case 'duelPick':{const [what,step]=arg.split(',');if(screen==='duels')turnPick(what,Number(step));break}
    case 'duelSend':sendDuel();break
    case 'duelDrive':goWide();driveDuel();break
    case 'duelLive':createRoom();break
    case 'duelOpen':duelOrigin='duels';openDuel(arg);break
    case 'duelRival':duel.pick=duel.found.runs[Number(arg)];paintDuel();break
    case 'duelRace':goWide();raceDuel();break
    case 'duelJoin':joinRoom();break
    case 'duelOffer':offerDuel();break
    case 'duelRetry':if(duelCard?.kind==='answer'&&!duelCard.busy){const sending=answerDuel();paintFinishBoard();await sending}break
    case 'duelCopy':copyLink();break
    case 'duelShare':shareLink(ui.querySelector('[data-act=duelShare]').dataset.text);break
    case 'duelReady':goWide();if(live?.rival)live.setReady(!live.ready);break
    case 'duelAgain':live?.setAgain();break
    case 'duelLeave':home(menus.homeIndex('duels'));break
    case 'local':if(own)openModes();break
    case 'roam':openRoam(arg);break
    case 'cup':if(own)openCup();break
    case 'cupPick':{const [what,step]=arg.split(',');if(screen==='cup')turnCupPick(what,Number(step));break}
    case 'cupStart':startCup();break
    case 'cupFriends':if(own)openCupFriends();break
    case 'cupRoom':if(screen==='cupFriends')createCupRoom();break
    case 'cupSplit':if(screen==='cupFriends')openSplit(cupPick);break
    case 'cupSetup':openCup();break
    case 'mapZoom':mapShown()?.closer(-.45*arg);break
    case 'mapHome':mapShown()?.home();break
    case 'roamWay':if(screen==='roam'&&ways(stages,roamPick.mode).includes(arg)){roamPick.way=arg;store('roam',roamPick);paintRoam()}break
    case 'roamFrom':
      if(screen!=='roam')break
      roamPick.from=arg;store('roam',roamPick);paintRoam();break
    case 'roamPick':{const [what,step]=arg.split(',');if(screen==='roam')turnRoamPick(what,Number(step));break}
    case 'roamStart':startRoam();break
    case 'roamTurn':turnRoam();break
    case 'roamAgain':if(screen==='roamEnd'){roam.at=0;stageIndex=stages.indexOf(legs(stages)[0]);load()}break
    case 'split':openSplit();break
    case 'splitPick':{const [what,step]=arg.split(',');if(screen==='split')turnSplit(what,Number(step));break}
    case 'splitStart':loadSplit();break
    case 'splitResume':resumeDuo();break
    case 'splitAgain':startDuo();break
    case 'splitEnd':duo.race.end();page('duoEnd',splitEnd(duo.race));break
    case 'splitSetup':{const race=twoUp?.race;endSplit();openSplit(race);break}
    case 'vrJoin':askName();break
    case 'vrKey':typeName(act.slice(6));break
    case 'board':if(own&&['home','stages','results','roam','roamEnd','cup','cupEnd'].includes(screen))openBoard(arg);break
    case 'boardStage':if(screen==='board')select(Number(arg)-boardSpan(stages,boardNow().kind).from);break
    case 'boardKind':if(screen==='board')turnBoard(arg);break
    case 'boardCar':if(screen==='board')turnBoardCar(arg);break
    case 'pilotEdit':pilotEdit=pilotEdit?.editing?null:{editing:true};paintPilot();break
    case 'pilotForget':{
      if(!pilotEdit?.sure){pilotEdit={sure:true};paintPilot();break}
      pilotEdit=null
      try{await board.forget();toast('Your times are gone from the board')}
      catch(error){toast(refusalText(error))}
      if(screen==='board')loadBoard()
      break
    }
    case 'vr':vr?vr.end():enterHeadset();break
    case 'vrCentre':vr?.centre();break
    case 'physics':if(screen==='board'){boardTurn++;page('physics',physicsScreen())}break
    case 'credits':page('credits',menus.creditsScreen());break
    case 'tip':tipOrigin={screen,selected};page('tip',tipScreen(current()));break
    case 'language':
      settings.language=settings.language==='en'?'es':'en'
      store('settings',settings)
      setLanguage(settings.language)
      ui.innerHTML=menus.home(car,lightMode)
      $('footer').innerHTML=menus.controlsFooter('home',full,car)
      select(selected)
      break
    case 'dec':case 'inc':adjust(arg,type==='inc'?1:-1);break
    case 'song':music.next();break
    case 'sound':
      if(!settings.volume){settings.volume=mix.volume;settings.muted=false}
      else settings.muted=!settings.muted
      updateButtons();store('settings',settings)
      if(menus.isSettings(screen))ui.innerHTML=menus.settingsScreen(sessionSettings(),screen),select(selected)
      toast(settings.muted?'Sound off':'Sound on');audio.ui('detent');break
    case 'fullscreen':
      if(needsHomeScreen){showHomeScreenPanel($('homeScreen'));break}
      try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
      catch{toast('Use your browser’s fullscreen shortcut')}
      break
  }
}
function key(code){
  if(code==='Blur'){pause();pauseDuo();return}
  if(replay?.desk)return replay.desk.key(code)
  if((screen==='garage'||screen==='stages'||screen==='roam'||screen==='cup')&&car.liveries?.length>1&&
     (code==='KeyL'&&screen!=='garage'||code==='KeyQ'||code==='KeyE'||code==='KeyC')){
    return action(code==='KeyQ'?'cycle:-1':'cycle:1')
  }
  if(repainting)return
  if(screen==='duo'&&duoKey(code))return
  if(code==='Centre'||code==='KeyZ'&&vr)return vr?.centre()
  if(code==='KeyF')return action('fullscreen')
  if(code==='KeyI'){
    settings.fps=settings.fps==='on'?'off':'on'
    $('fps').hidden=settings.fps!=='on'
    store('settings',settings)
    if(screen==='graphics')ui.innerHTML=menus.settingsScreen(sessionSettings(),screen),select(selected)
    return
  }
  if(code==='KeyM')return action('sound')
  if(code==='KeyN'&&own&&tracks.length)return action('song')
  if(screen==='film'){
    if(['Escape','Enter','Space','Backspace'].includes(code))endFilm()
    else if(code==='KeyK')takePhoto=true
    else if(code==='KeyP')pause()
    return
  }
  if(screen==='photo'){
    if(['Escape','KeyO','Backspace'].includes(code))return closePhoto()
    if(code==='KeyP'){closePhoto();if(!replay)resume();return}
    return photo.key(code)
  }
  if(code==='KeyO')return openPhoto()
  if(screen==='replay'){
    if(['Escape','KeyT','Backspace'].includes(code))return closeReplay()
    if(code==='KeyP'&&replay.origin==='pause'){closeReplay();return resume()}
    if(code==='Enter'&&document.activeElement?.tagName==='BUTTON')return document.activeElement.click()
    return replay.key(code,controls.keys.has('ShiftLeft')||controls.keys.has('ShiftRight'))
  }
  if(code==='KeyT')return openReplay()
  if(screen==='results'&&code==='KeyS')return details()
  if(screen==='results'&&code==='KeyK')return finishPhoto.camera.capture()
  if(code==='KeyK'&&(['race','count','garage'].includes(screen)||titleReady)){
    if(titleReady)view.title.photo=true
    takePhoto=true
    return
  }
  if(screen==='loading')return
  if(screen==='race'||screen==='count'){
    const change=selectView(code,mode)
    if(change!==null){
      mode=change
      feedback(views[mode],.8)
    }
    if(code==='KeyG'){
      settings.hands=view.hands=!view.hands
      store('settings',settings)
      feedback('Cockpit hands · '+(view.hands?'On':'Off'),1.1)
    }
    // Down on a direction pad too. The arrow of the keyboard is the brake.
    if((code==='KeyJ'||code==='ArrowDown'&&['pad','wheel'].includes(controls.device))&&vehicle.spec.exhaustBrake){
      vehicle.choke=!vehicle.choke
      showChoke()
      feedback('Exhaust brake · '+(vehicle.choke?'On':'Off'),1.1)
    }
    if(code==='KeyV')feedback('Wipers · '+vehicle.wiper.cycle(),1.1)
    if(code==='KeyL'){
      vehicle.lights=!vehicle.lights
      feedback('Lamps · '+(vehicle.lights?'On':'Off'),1.1)
    }
    if(code==='KeyH')$('hud').classList.toggle('quiet')
    if(code==='KeyB'&&!duel&&!live&&!roam&&!cup){
      const modes=menus.settingsRows.find(row=>row[0]==='comparison')[2]
      settings.comparison=modes[(modes.indexOf(settings.comparison)+1)%modes.length]
      store('settings',settings)
      const text=settings.comparison==='off'?'Off':!reference?'Record a new best first':
        settings.comparison==='ghost'?'Ghost':'Time gap'
      feedback('Best run · '+text,1.6)
    }
    if(code==='Escape'||code==='KeyP')pause()
    if(code==='KeyR'&&!live)roam?mendRoam():resetStage()
    if(code==='Backspace')recover()
    return
  }
  if(screen==='pause'&&vehicle?.retired){
    if(code==='KeyR')return roam?mendRoam():resetStage()
    if(code==='KeyT')return openReplay()
    if(code==='KeyO')return openPhoto()
  }
  if(code==='Escape'||code==='Backspace'||(code==='KeyP'&&screen==='pause'))return back()
  if(screen==='garage'&&code==='KeyB')return action('brands')
  if((screen==='brands'||screen==='modes')&&code.startsWith('Arrow'))return stepGrid(code)
  if(screen==='garage'&&code==='KeyL')return action('lamps')
  if(screen==='garage'&&code==='KeyH'&&view.panels.active)return action('panel')
  if(screen==='garage'&&code.startsWith('Arrow')){
    if(cars.length>1&&(code==='ArrowUp'||code==='ArrowDown'))return action(code==='ArrowUp'?'car:-1':'car:1')
    if(view.fixed>=6){
      const step=view.fixed===7?.41:.105
      const limit=view.fixed===7?1.55:.35
      view.pan=Math.min(limit,Math.max(-limit,view.pan+(code==='ArrowRight'?step:-step)))
      return
    }
    if(view.fixed)view.setAngle(0)
    view.orbit+=(code==='ArrowRight'?.2:code==='ArrowLeft'?-.2:0)
    view.lastInteraction=performance.now()/1000
  }
  if(code==='Enter'||code==='Space'){
    const active=document.activeElement
    if(active?.matches('.socials a:focus-visible,.support a:focus-visible,.production a:focus-visible,.almanejo:focus-visible,.tipPage a:focus-visible')){active.click();return}
    if(active?.tagName==='BUTTON' && active.matches(':focus-visible')&&!active.matches('.specialStage')){
      active.click();return
    }
    if(screen==='tip')ui.querySelector('.tipPage a').click()
    else if(screen==='stages')action('start')
    else if(menus.isSettings(screen))adjust(menus.rowsOf(screen)[selected][0],1)
    else if(screen==='controls'||screen==='garage'||screen==='credits'||screen==='physics')back()
    else if(screen==='board'){
      if(!vr)return
      if(vr.reading===-1)askName()
      else readRows(vr.reading===null?-1:null)
    }
    else action(ui.querySelector('[data-option].selected')?.dataset.act)
  }
  if(screen==='board'&&(code==='KeyQ'||code==='KeyE'))stepBoard(code==='KeyQ'?-1:1)
  if(code.startsWith('Arrow')){
    if(screen==='credits'||screen==='physics'){
      const direction=code==='ArrowDown'||code==='ArrowRight'?1:-1
      ui.querySelector('.sources').scrollBy({top:direction*72})
      return
    }
    document.activeElement?.blur()
    const delta=code==='ArrowDown'||code==='ArrowRight'?1:-1
    if(screen==='vrName')select(stepKey(selected,code),true)
    else if(screen==='board'&&vr&&vr.reading!==null&&code!=='ArrowLeft'&&code!=='ArrowRight')readRows(vr.reading+delta)
    else if(screen==='board'&&(code==='ArrowLeft'||code==='ArrowRight'))turnBoardCar(delta)
    else if(screen==='board'){
      // Past either end comes the next list.
      const next=selected+delta
      if(next<0||next>=ui.querySelectorAll('[data-option]').length)stepBoard(delta,delta<0||0)
      else select(next,true)
    }
    else if(screen==='duels'&&(code==='ArrowLeft'||code==='ArrowRight')){
      const what=ui.querySelectorAll('[data-option]')[selected]?.dataset.pick
      if(what)turnPick(what,delta)
    }
    else if(screen==='roam'&&(code==='ArrowLeft'||code==='ArrowRight')){
      const what=ui.querySelectorAll('[data-option]')[selected]?.dataset.pick
      if(what)turnRoamPick(what,delta)
    }
    else if(screen==='cup'&&(code==='ArrowLeft'||code==='ArrowRight')){
      const what=ui.querySelectorAll('[data-option]')[selected]?.dataset.pick
      if(what)turnCupPick(what,delta)
    }
    else if(screen==='split'&&(code==='ArrowLeft'||code==='ArrowRight')){
      const what=ui.querySelectorAll('[data-option]')[selected]?.dataset.pick
      if(what)turnSplit(what,delta)
    }
    else if(menus.isSettings(screen)&&(code==='ArrowLeft'||code==='ArrowRight'))adjust(menus.rowsOf(screen)[selected][0],delta)
    else if(screen==='stages'&&own&&!full){
      // Past either end of the list comes the next zone.
      const rows=menus.stageRows(false,zone).length,next=selected+delta
      if(code==='ArrowLeft'||code==='ArrowRight'){audio.ui('select');turnZone(zone+delta)}
      else if(next<0||next>=rows){audio.ui('select');turnZone(zone+delta,delta<0?-1:0)}
      else select(next,true)
    }
    else select(selected+delta,true)
  }
}
document.addEventListener('click',e=>{
  const btn=e.target.closest('button[data-act]')
  if(btn){
    if(e.detail||!btn.closest('.paintDial,#panelSwitch'))btn.blur()
    action(btn.dataset.act)
  }
})
function hover(e){
  const b=e.target.closest('[data-option]')
  if(!b||(screen==='stages'||screen==='board')&&e.type!=='focusin')return
  select([...ui.querySelectorAll('[data-option]')].indexOf(b),true)
}
ui.addEventListener('pointermove',hover);ui.addEventListener('focusin',hover)
// The map fills everything that is not a button or a list.
const mapShown=()=>stageMap&&document.body.classList.contains('mapped')?stageMap:null
// Beside the narrow panel of NO VECI there is only the page itself.
const mapFree=target=>(ui.contains(target)||[document.body,document.documentElement,$('view')].includes(target))&&!target.closest('button:not(.mapLabel),a,input,.setting,.profilePlotInner,.stagesList,.zones')
// Where the menu can go from here, and the list that a road picks from first.
const mapRoads=()=>screen==='stages'?full?[rallyStages,rallyStages]:[zoneStages.flat(),menus.stageRows(false,zone)]:
  screen==='roam'?[ways(stages,roamPick.mode).map(id=>stages.find(t=>t.id===id)),[]]:[[],[]]
function roadAt(x,y,reach){
  const [all,rows]=mapRoads(),near=stageMap.near(all,x,y,reach),now=screen==='roam'?roamTrack():stages[previewIndex]
  // The road being driven is chosen already. Its other way has a button.
  if(screen==='roam'&&near.some(t=>roadOf(t)===roadOf(now)&&(t===now||!roadLeg(t))))return null
  const to=choose(near,rows,now)
  return to===now?null:to
}
function tapMap(x,y,touch){
  const to=roadAt(x,y,touch?24:12)
  if(!to)return
  stageMap.point('')
  if(screen==='roam')return action('roamWay:'+to.id)
  const at=menus.stageRows(full,zone).indexOf(to)
  if(at>=0)return select(at,true)
  audio.ui('select')
  const there=menus.zoneOf(to)
  turnZone(there,menus.stageRows(false,there).indexOf(to))
}
let mapTip=!get('mapTip').seen
const gestures=new MapGestures({map:mapShown,free:mapFree,tap:tapMap,
  hover(at){
    const to=at&&roadAt(...at,12)
    document.body.classList.toggle('onRoad',!!to)
    stageMap.point(to?.name??'',...at??[])
  },
  used(){
    if(!mapTip)return
    mapTip=false;store('mapTip',{seen:true})
    ui.querySelector('.mapTip')?.remove()
  }})
window.addEventListener('pointerdown',e=>gestures.down(e))
window.addEventListener('pointermove',e=>gestures.move(e))
for(const end of ['pointerup','pointercancel'])window.addEventListener(end,e=>gestures.up(e))
window.addEventListener('click',e=>gestures.click(e),true)
window.addEventListener('contextmenu',e=>{if(mapShown()&&mapFree(e.target))e.preventDefault()})
// Safari has a pinch of its own, which would enlarge the page.
for(const pinch of ['gesturestart','gesturechange'])window.addEventListener(pinch,e=>{if(mapShown()&&!enlarged())e.preventDefault()},{passive:false})
window.addEventListener('wheel',e=>{
  if(mapShown()&&e.ctrlKey)e.preventDefault()
  gestures.wheel(e)
},{passive:false})
window.addEventListener('blur',()=>{if(!vr){pause();pauseDuo()}})
document.addEventListener('visibilitychange',()=>{if(away()){pause();pauseDuo()}})
window.addEventListener('resize',()=>{
  if(vr||screen==='error'||replay?.desk?.working)return
  if(photo)return photo.resize()
  if(view){
    fitView()
    if(screen==='prize')return
    if(movie){movie.render(view,audio,ui,0);return}
    if(replay){replay.dirty=true;replay.draw(0);return}
    if(screen==='results'&&finishPhoto){finishPhoto.compose();finishPhoto.draw();return}
    if(duo&&['duo','duoPause','duoEnd'].includes(screen))return drawDuo(0)
    if(vehicle&&document.body.classList.contains('render'))view.draw(vehicle,mode,0,settings.shake)
  }
})
$('view').addEventListener('webglcontextlost',e=>{
  e.preventDefault();audio.stop()
  replay?.desk?.close()
  if(photo){photo.close();photo=null}
  replay=tape=null
  document.body.classList.remove('noFrame')
  graphicsLost=true
  failed({phase:'lost'},'lost')
})
$('fps').hidden=settings.fps!=='on'
let sampleStart=0,frames=0

// ---- Virtual reality ----
// Taking the headset out of the browser hides nothing: the page stays open.
function offerHeadset(){
  if(own&&!phone&&!lightMode)headsetReady().then(ready=>{
    $('vr').hidden=!ready&&!vr
    if(screen==='home'&&!vr)inviteHeadset()
  })
}
// In the headset's own browser this is what the player came for.
function inviteHeadset(){
  if(!standalone||$('vr').hidden||ui.querySelector('.vrEnter'))return
  ui.querySelector('.startLine')?.insertAdjacentHTML('beforeend',`<button class="vrEnter" data-act="vr">${icon('headset')}<span>Play in virtual reality</span></button>`)
}
offerHeadset()
navigator.xr?.addEventListener?.('devicechange',offerHeadset)
async function enterHeadset(){
  if(vrBusy||vr)return
  vrBusy=true
  let next
  try{
    const session=await requestHeadset()
    if(screen==='photo')closePhoto()
    if(screen==='replay')closeReplay()
    if(screen==='race'||screen==='count')pause()
    if(twoUp||duo)home()
    await prepare(()=>{})
    next=new Headset(view,ui,controls)
    await next.start(session,{way:pictureWays[headsetWay()],onEnd:()=>leaveHeadset(next),onAway:()=>{if(vr===next)pause()},
      onFrame:now=>{
        try{renderFrame(now)}catch(error){next.end();failed(error,'frame')}
      }})
    if(next.closed)return
    vr=next
    titleReady=false
    stageMap&&document.body.classList.remove('mapped')
    document.body.classList.add('headset')
    $('vr').setAttribute('aria-pressed','true')
    mode=0
    fitView()
    headsetMenu(screen)
    select(selected)
    // The road needs other shaders here. Build them before showing it.
    if(vehicle){vr.warming=true;await view.warm();next.warming=false}
  }catch(error){
    console.error(error)
    if(next&&!next.closed)next.close()
    if(next&&standalone)return askHeadset(next,error)
    toast(error.name==='NotAllowedError'?'The browser did not allow virtual reality':
      standalone?'The headset did not start. Close other tabs and try again.':
      'The headset did not start. Check that its link to the computer is on.',5200)
  }finally{vrBusy=false}
}
// The way to draw in a headset on its own, once the faster ones stayed black.
const headsetWay=()=>+get('headsetWay')||0
// Nobody else can see what a headset shows. When its picture ends without a
// drive, ask, and let the next try draw another way.
function askHeadset({report},error){
  const note=$('stopped'),way=headsetWay()
  note.innerHTML=`<strong>Did you see the game in virtual reality?</strong>
    <p>If it stayed black, the next try draws it another way.</p>
    <code></code><button type="button" data-seen="0">It stayed black</button> <button type="button" data-seen="1">I saw it</button>`
  note.querySelector('code').textContent=`VR${way+1} ${report}${error?' '+String(error.message||error.name).slice(0,60):''}`
  note.hidden=false
  note.onclick=e=>{
    const seen=e.target.dataset?.seen
    if(!seen)return
    if(seen==='0')store('headsetWay',(way+1)%pictureWays.length)
    note.hidden=true;note.onclick=null
  }
}
// Back to the monitor, on the same screen.
function leaveHeadset(from){
  if(vr!==from)return
  vr=null
  document.body.classList.remove('headset')
  $('vr').setAttribute('aria-pressed','false')
  fitView()
  lastFrame=performance.now()
  if(standalone&&(from.trouble||!from.drove))askHeadset(from)
  if(naming)leaveName()
  if(screen==='race'||screen==='count')pause()
  else if(screen==='home')home(selected)
  else if(screen==='garage')load(true)
  else if(screen==='stages')startMenu(full,previewIndex)
  else if(screen==='roam')paintRoam()
  else if(screen==='cup')paintCup()
  else if(screen==='results')showResults()
  else if(screen==='pause')page('pause',pauseMenu())
  if(vehicle&&screen==='pause')view.draw(vehicle,mode,0,settings.shake)
}
// What a headset can't show leaves the menus.
function headsetBoards(){
  const list=ui.querySelector('.options'),chosen=ui.querySelector('[data-option].selected')
  ui.querySelectorAll('.options [data-act=vrJoin],.options [data-act=board]').forEach(button=>button.remove())
  if(!list)return
  const rows=(unsigned()?menus.optionRow('vrJoin',measure(screen==='results'?'stage':cup?'laps':'hesi').publish,'board'):'')+
    (screen==='pause'?'':menus.optionRow('board','Leaderboards','board'))
  const before=list.querySelector('[data-act=select],[data-act=roamPick],[data-act=home]')
  before?before.insertAdjacentHTML('beforebegin',rows):list.insertAdjacentHTML('beforeend',rows)
  // The chosen option stays chosen, wherever it is now.
  const at=[...ui.querySelectorAll('[data-option]')].indexOf(chosen)
  if(at>=0)select(at)
}
function headsetMenu(kind){
  ui.querySelectorAll('[data-act=photo],[data-act=replay],[data-act=split]').forEach(button=>button.remove())
  if(kind==='pause')ui.querySelector('.options [data-act=home]')?.insertAdjacentHTML('beforebegin',
    (standalone&&vr.fps?`<p class="vrPace">${Math.round(vr.fps)} fps / ${vr.rate} Hz · ${vr.rung+1}/${rungs} · CPU ${Math.round(vr.busy*100)}% ·${vr.card?.ms?` GPU ${Math.round(vr.card.ms)} ms ·`:''} ${vr.stage}</p>`:'')+
    menus.optionRow('vrCentre','Centre the view','headset')+menus.optionRow('vr','Leave virtual reality','exit'))
  if(own&&(kind==='results'||kind==='roamEnd'||kind==='cupEnd'||kind==='pause'&&(roam?.mode==='hesi'||cup)))headsetBoards()
}
const away=()=>document.hidden&&!vr
function headsetFrame(now,dt){
  vr.ahead=screen==='race'?stepBank:0
  if(screen==='race'){vr.watch(dt);vr.drove=true}
  for(const code of vr.keys(screen==='race'||screen==='count',now))controls.emit(code)
}
function drawHeadsetMenu(now){
  const waiting=screen==='loading'||screen==='wait'||vr.warming
  // Behind a menu the road waits as the driver left it.
  if(vehicle&&!waiting&&(vehicle.track.base??vehicle.track)===view.track&&view.ext.root.parent===view.scene)view.draw(vehicle,mode,0,0,null,0)
  else vr.workshop(waiting)
  vr.words(now,screen,false)
}
function frame(now){
  // The headset asks for its own frames.
  try{if(!vr&&pacer.ready(now))renderFrame(now)}catch(error){failed(error,'frame')}
  requestAnimationFrame(frame)
}
function renderFrame(now){
  if(!$('fps').hidden){
    if(now-sampleStart>900){
      const moving=screen==='race'||screen==='count'
      const buffer=moving&&view?.adapts&&(view.quality==='high'?view.optics?.sceneBuffer:$('view'))
      const detail=buffer?' · Auto '+buffer.width+'×'+buffer.height:''
      $('fps').textContent=Math.round(1000*frames/(now-sampleStart))+' fps'+detail
      sampleStart=now;frames=0
    }
    frames++
  }
  const dt=Math.max(0,Math.min(.2,(now-lastFrame)/1000))
  lastFrame=now;controls.poll()
  controls.push(screen==='race'&&vehicle&&!vehicle.finished&&!vehicle.retired?vehicle:null,settings,now/1000,dt)
  if(wheelPanel)wheelPanel.draw(toast)
  if(live)runLive()
  if(vr)headsetFrame(now,dt)
  if(vr&&!['race','count'].includes(screen))drawHeadsetMenu(now)
  else if(titleReady)view.drawCover(dt)
  else if(document.body.classList.contains('mapped'))stageMap.draw(dt)
  else if(screen==='duo')runDuo(dt)
  else if(screen==='split')watchPads()
  else if(screen==='photo')photo.draw(controls,dt)
  else if(screen==='replay')replay.draw(dt)
  else if(screen==='film'){
    if(movie.render(view,audio,ui,dt))endFilm()
  }
  else if(screen==='prize')prizeShow?.draw(dt)
  else if(screen==='results')finishPhoto?.draw()
  else if(screen==='cupEnd')runCupEnd(dt)
  else if(screen==='duoEnd'&&duo?.race.field)runDuoEnd()
  else if(screen==='versus'){if($('rivalShare'))$('rivalShare').textContent=Math.round(live.rivalShare*100)+'%'}
  else if(screen==='garage'||screen==='brands'){
    if(view.fixed===6||view.fixed===7){
      if(bench?.car!==car)bench=new Workshop(car)
      const input=controls.read()
      if(view.fixed===6){input.gas=controls.keys.has('ArrowUp')?0:input.gas;input.turn=input.brake=0}
      else{input.turn=controls.keys.has('ArrowLeft')||controls.keys.has('ArrowRight')?0:input.turn;input.gas=0}
      const state=bench.update(input,dt)
      if(view.fixed===6){
        audio.update(bench.v,car.sound,'engine')
        $('benchRpm').textContent=String(Math.round(state.rpm/10)*10)
        $('tachBar').style.transform='scaleX('+Math.min(1,state.rpm/car.dynamics.redline)+')'
      }
      view.drawGarage(dt,state)
    }else{
      bench=null
      view.drawGarage(dt)
    }
  }
  else if(screen==='race'||screen==='count'){
    if(screen==='count'){
      const old=Math.ceil(countdown)
      vehicle.stage(controls.read().gas,Math.min(dt,countdown))
      if(cup)vehicle.traffic.stage(Math.min(dt,countdown))
      // A live race starts on the shared clock. runLive() says go.
      countdown=live?Math.max(1e-6,-live.clock):Math.max(0,countdown-dt)
      const count=Math.ceil(countdown)
      if(old!==count&&count<=3)countCue(count)
      if(!countdown){page('race');cueEnd=.68}
    }else{
      const lost=!!vehicle.excursion,missed=!!vehicle.field?.missed,failed=vehicle.condition.failure
      stepBank=live?0:stepBank+dt
      while(stepBank>=stepSize){
        tape.advance(vehicle,controls.read(),settings)
        stepBank-=stepSize
      }
      if(vehicle.field?.missed&&!missed&&!roam)feedback('Missed the finish   ·   Cross between the posts or use Backspace   +5 s',6.6)
      if(vehicle.excursion&&!lost)feedback('Off the road   ·   Backspace to recover'+(roam||cup?'':'   +5 s'),6.6)
      if(vehicle.excursion&&vehicle.condition.failure&&!failed)feedback(vehicle.condition.failure,6.6)
      if(!vehicle.excursion&&lost){
        view.spray.clear();view.chaseHeading=null;view.frame=0
        feedback(roam||cup?'Road recovery':'Road recovery   +5 s')
      }
      if(roam){lastSplit=vehicle.splits.length;runRoam()}
      if(cup)runCup(dt)
      if(cueEnd&&vehicle.elapsed>cueEnd){$('cue').textContent='';cueEnd=0}
      if(vehicle.splits.length>lastSplit){
        const split=vehicle.splits[lastSplit],pb=duel||live?null:records[recordKey(vehicle.track)]?.splits[lastSplit]
        feedback('Split '+(lastSplit+1)+'   '+menus.time(split)+(pb?'   '+(split<pb?'−':'+')+Math.abs(split-pb).toFixed(2):''),2.6)
        lastSplit++
      }
    }
    startGuide.update(vehicle,controls,settings)
    if(screen==='race')controls.feedback.input(controls.pad,vehicle,settings.vibration,performance.now())
    audio.update(vehicle,car.sound,vehicle.excursion&&!own?2:insideMode(mode))
    const showLine=(settings.comparison==='ghost'||duel)&&screen==='race'&&!takePhoto&&!$('hud').classList.contains('quiet')
    const glance=controls.lookingBack&&!vr?lookBack(mode):null
    view.draw(vehicle,glance?2:mode,dt,vr?0:settings.shake,glance,dt,showLine&&!live?reference?.pose(vehicle.time):null,{duel:!!duel,rival:friendPose()})
    drawHUD(vehicle,settings.comparison!=='off'||duel||live?reference:null)
    vr?.words(now,screen,true,mode===1||mode===2)
    if(vehicle.retired&&live)retireLive()
    else if(vehicle.retired)pause()
    else if(vehicle.finished)finish()
  }
  if(takePhoto){
    takePhoto=false
    if(vr)return
    const label=screen==='home'?'Cover':screen==='garage'||screen==='brands'?'Garage':
      vehicle?vehicle.track.name+' '+Math.round(vehicle.s)+'m':''
    if(label)saveFrame($('view'),label,ok=>toast(ok?'Photo captured':'Capture unavailable'))
  }
}
if(stopped){
  const note=$('stopped'),{maxTouchPoints,userAgent}=navigator
  note.innerHTML=`<strong>The browser closed the page</strong>
    <p>It ran out of memory while loading the stage. The next try uses lighter graphics.</p>
    <code></code><button type="button">Got it</button>`
  // What to send along with a report. Nothing leaves the phone by itself.
  note.querySelector('code').textContent=`${stopped} · ${/(?:OS|Version|Chrome)[ /][\d_.]+/.exec(userAgent)?.[0]||maxTouchPoints} · ${innerWidth}x${innerHeight}@${devicePixelRatio}`
  note.hidden=false
  note.querySelector('button').onclick=()=>{note.hidden=true}
}
if(phone)askSteering()
// Going home clears a challenge from the address, so read it first.
const asked=new URLSearchParams(location.search)
home();requestAnimationFrame(frame)
meter=own?startMeter({get,store,phone,away,driving:()=>['race','count','duo','film'].includes(screen)}):null
// While developing, ?premio shows the Captiva without driving the rally, and
// ?premio=choachi the Sentra.
if(import.meta.env.DEV&&asked.has('premio'))prepare(()=>{}).then(()=>
  showPrize(asked.get('premio')==='choachi'?{car:choachi.prizes[0],won:'choachi'}:asked.get('premio')==='circuito'?{car:circuitWin.prizes[0],won:'circuit'}:{car:surprise.prize,won:'rally'}))
if(own){
  if(asked.get('reto'))openDuel(asked.get('reto'))
  else if(asked.get('vivo'))openRoomLink(asked.get('vivo'))
  window.addEventListener('pagehide',()=>live?.leave())
}
