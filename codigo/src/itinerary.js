import {own,renault4} from './variant.js'
import {clamp} from './stages.js'
import {assetURL} from './assetBytes.js'
import {localWeather} from './climate.js'
import {waterCall} from './hydrology.js'
import {icon} from './icons.js'
import {surfaceName} from './surface.js'

// The photographs come from the playable car and roads. Keep literal references
// so the portable builder can also pack them into the offline HTML.
const albums={
  '1410-sport':{
    balea:{galben:'/itinerary/balea-galben.webp',brasov:'/itinerary/balea-brasov.webp',sprint:'/itinerary/balea-sprint.webp'},
    santa:{galben:'/itinerary/santa-galben.webp',brasov:'/itinerary/santa-brasov.webp',sprint:'/itinerary/santa-sprint.webp'},
    apuseni:{galben:'/itinerary/apuseni-galben.webp',brasov:'/itinerary/apuseni-brasov.webp',sprint:'/itinerary/apuseni-sprint.webp'},
    bicaz:{galben:'/itinerary/bicaz-galben.webp',brasov:'/itinerary/bicaz-brasov.webp',sprint:'/itinerary/bicaz-sprint.webp'},
    dobrogea:{galben:'/itinerary/dobrogea-galben.webp',brasov:'/itinerary/dobrogea-brasov.webp',sprint:'/itinerary/dobrogea-sprint.webp'}
  },
  '1100-s':{
    balea:{canar:'/itinerary/balea-canar.webp',argedava:'/itinerary/balea-argedava.webp',vultur:'/itinerary/balea-vultur.webp'},
    santa:{canar:'/itinerary/santa-canar.webp',argedava:'/itinerary/santa-argedava.webp',vultur:'/itinerary/santa-vultur.webp'},
    apuseni:{canar:'/itinerary/apuseni-canar.webp',argedava:'/itinerary/apuseni-argedava.webp',vultur:'/itinerary/apuseni-vultur.webp'},
    bicaz:{canar:'/itinerary/bicaz-canar.webp',argedava:'/itinerary/bicaz-argedava.webp',vultur:'/itinerary/bicaz-vultur.webp'},
    dobrogea:{canar:'/itinerary/dobrogea-canar.webp',argedava:'/itinerary/dobrogea-argedava.webp',vultur:'/itinerary/dobrogea-vultur.webp'}
  },
  '1304-4x4':{
    balea:{molid:'/itinerary/balea-molid.webp',asistenta:'/itinerary/balea-asistenta.webp',bucegi:'/itinerary/balea-bucegi.webp'},
    santa:{molid:'/itinerary/santa-molid.webp',asistenta:'/itinerary/santa-asistenta.webp',bucegi:'/itinerary/santa-bucegi.webp'},
    apuseni:{molid:'/itinerary/apuseni-molid.webp',asistenta:'/itinerary/apuseni-asistenta.webp',bucegi:'/itinerary/apuseni-bucegi.webp'},
    bicaz:{molid:'/itinerary/bicaz-molid.webp',asistenta:'/itinerary/bicaz-asistenta.webp',bucegi:'/itinerary/bicaz-bucegi.webp'},
    dobrogea:{molid:'/itinerary/dobrogea-molid.webp',asistenta:'/itinerary/dobrogea-asistenta.webp',bucegi:'/itinerary/dobrogea-bucegi.webp'}
  },
  '1304-r':{
    balea:{jar:'/itinerary/balea-jar.webp',viscol:'/itinerary/balea-viscol.webp',corb:'/itinerary/balea-corb.webp'},
    santa:{jar:'/itinerary/santa-jar.webp',viscol:'/itinerary/santa-viscol.webp',corb:'/itinerary/santa-corb.webp'},
    apuseni:{jar:'/itinerary/apuseni-jar.webp',viscol:'/itinerary/apuseni-viscol.webp',corb:'/itinerary/apuseni-corb.webp'},
    bicaz:{jar:'/itinerary/bicaz-jar.webp',viscol:'/itinerary/bicaz-viscol.webp',corb:'/itinerary/bicaz-corb.webp'},
    dobrogea:{jar:'/itinerary/dobrogea-jar.webp',viscol:'/itinerary/dobrogea-viscol.webp',corb:'/itinerary/dobrogea-corb.webp'}
  },
  '1300-break':{
    balea:{
      pitesti:'/itinerary/balea-pitesti.webp',
      salvamont:'/itinerary/balea-salvamont.webp',
      carpati:'/itinerary/balea-carpati.webp',
      fulger:'/itinerary/balea-fulger.webp',
      delta:'/itinerary/balea-delta.webp',
      posta:'/itinerary/balea-posta.webp',
      mandarin:'/itinerary/balea-mandarin.webp',
      visiniu:'/itinerary/balea-visiniu.webp'
    },
    santa:{
      pitesti:'/itinerary/santa-pitesti.webp',
      salvamont:'/itinerary/santa-salvamont.webp',
      carpati:'/itinerary/santa-carpati.webp',
      fulger:'/itinerary/santa-fulger.webp',
      delta:'/itinerary/santa-delta.webp',
      posta:'/itinerary/santa-posta.webp',
      mandarin:'/itinerary/santa-mandarin.webp',
      visiniu:'/itinerary/santa-visiniu.webp'
    },
    apuseni:{
      pitesti:'/itinerary/apuseni-pitesti.webp',
      salvamont:'/itinerary/apuseni-salvamont.webp',
      carpati:'/itinerary/apuseni-carpati.webp',
      fulger:'/itinerary/apuseni-fulger.webp',
      delta:'/itinerary/apuseni-delta.webp',
      posta:'/itinerary/apuseni-posta.webp',
      mandarin:'/itinerary/apuseni-mandarin.webp',
      visiniu:'/itinerary/apuseni-visiniu.webp'
    },
    bicaz:{
      pitesti:'/itinerary/bicaz-pitesti.webp',
      salvamont:'/itinerary/bicaz-salvamont.webp',
      carpati:'/itinerary/bicaz-carpati.webp',
      fulger:'/itinerary/bicaz-fulger.webp',
      delta:'/itinerary/bicaz-delta.webp',
      posta:'/itinerary/bicaz-posta.webp',
      mandarin:'/itinerary/bicaz-mandarin.webp',
      visiniu:'/itinerary/bicaz-visiniu.webp'
    },
    dobrogea:{
      pitesti:'/itinerary/dobrogea-pitesti.webp',
      salvamont:'/itinerary/dobrogea-salvamont.webp',
      carpati:'/itinerary/dobrogea-carpati.webp',
      fulger:'/itinerary/dobrogea-fulger.webp',
      delta:'/itinerary/dobrogea-delta.webp',
      posta:'/itinerary/dobrogea-posta.webp',
      mandarin:'/itinerary/dobrogea-mandarin.webp',
      visiniu:'/itinerary/dobrogea-visiniu.webp'
    }
  },
  '1300-r100':{
    balea:{cobalt:'/itinerary/balea-cobalt.webp'},
    santa:{cobalt:'/itinerary/santa-cobalt.webp'},
    apuseni:{cobalt:'/itinerary/apuseni-cobalt.webp'},
    bicaz:{cobalt:'/itinerary/bicaz-cobalt.webp'},
    dobrogea:{cobalt:'/itinerary/dobrogea-cobalt.webp'}
  },
  '1300-807':{
    balea:{bleu:'/itinerary/balea-bleu.webp'},
    santa:{bleu:'/itinerary/santa-bleu.webp'},
    apuseni:{bleu:'/itinerary/apuseni-bleu.webp'},
    bicaz:{bleu:'/itinerary/bicaz-bleu.webp'},
    dobrogea:{bleu:'/itinerary/dobrogea-bleu.webp'}
  },
  '1300-17':{
    balea:{ivory:'/itinerary/balea-ivory.webp',tour:'/itinerary/balea-tour.webp',ruby:'/itinerary/balea-ruby.webp'},
    santa:{ivory:'/itinerary/santa-ivory.webp',tour:'/itinerary/santa-tour.webp',ruby:'/itinerary/santa-ruby.webp'},
    apuseni:{ivory:'/itinerary/apuseni-ivory.webp',tour:'/itinerary/apuseni-tour.webp',ruby:'/itinerary/apuseni-ruby.webp'},
    bicaz:{ivory:'/itinerary/bicaz-ivory.webp',tour:'/itinerary/bicaz-tour.webp',ruby:'/itinerary/bicaz-ruby.webp'},
    dobrogea:{ivory:'/itinerary/dobrogea-ivory.webp',tour:'/itinerary/dobrogea-tour.webp',ruby:'/itinerary/dobrogea-ruby.webp'}
  }
}
const withRenault4=['calle92-javeriana','javeriana-calle92','norte-sur']
const avenue={
  circunvalar:'/circunvalar/stages/circunvalar.webp',
  'javeriana-candelaria':'/circunvalar/stages/javeriana-candelaria.webp',
  'candelaria-javeriana':'/circunvalar/stages/candelaria-javeriana.webp',
  'calle92-javeriana':'/circunvalar/stages/calle92-javeriana.webp',
  'javeriana-calle92':'/circunvalar/stages/javeriana-calle92.webp',
  'norte-sur':'/circunvalar/stages/norte-sur.webp',
  'sur-norte':'/circunvalar/stages/sur-norte.webp',
  'calle92-calle72':'/circunvalar/stages/calle92-calle72.webp',
  'calle72-calle92':'/circunvalar/stages/calle72-calle92.webp',
  'calle72-javeriana':'/circunvalar/stages/calle72-javeriana.webp',
  'javeriana-calle72':'/circunvalar/stages/javeriana-calle72.webp',
  'monserrate-candelaria':'/circunvalar/stages/monserrate-candelaria.webp',
  'candelaria-monserrate':'/circunvalar/stages/candelaria-monserrate.webp',
  'monserrate-parque':'/circunvalar/stages/monserrate-parque.webp',
  'choachi-1':'/circunvalar/stages/choachi-1.webp',
  'choachi-2':'/circunvalar/stages/choachi-2.webp',
  'choachi-3':'/circunvalar/stages/choachi-3.webp',
  'choachi-4':'/circunvalar/stages/choachi-4.webp',
  'choachi-5':'/circunvalar/stages/choachi-5.webp',
  'lasmonas-bogota':'/circunvalar/stages/lasmonas-bogota.webp',
  'guadalupe-bogota':'/circunvalar/stages/guadalupe-bogota.webp',
  'virgen-lasmonas':'/circunvalar/stages/virgen-lasmonas.webp',
  'viejo-silverio':'/circunvalar/stages/viejo-silverio.webp',
  'viejo-colombia86':'/circunvalar/stages/viejo-colombia86.webp',
  'virgen-viejo':'/circunvalar/stages/virgen-viejo.webp',
  'autopista-guatavita':'/circunvalar/stages/autopista-guatavita.webp',
  'guatavita-guasca':'/circunvalar/stages/guatavita-guasca.webp',
  'guasca-cuchilla':'/circunvalar/stages/guasca-cuchilla.webp',
  'cuchilla-guasca':'/circunvalar/stages/cuchilla-guasca.webp',
  'guasca-guatavita':'/circunvalar/stages/guasca-guatavita.webp',
  'guatavita-autopista':'/circunvalar/stages/guatavita-autopista.webp',
  'calle92-caro':'/circunvalar/stages/calle92-caro.webp',
  'caro-calle92':'/circunvalar/stages/caro-calle92.webp',
  'calle92-calle170':'/circunvalar/stages/calle92-calle170.webp',
  'calle170-calle92':'/circunvalar/stages/calle170-calle92.webp',
  'calle170-caro':'/circunvalar/stages/calle170-caro.webp',
  'caro-calle170':'/circunvalar/stages/caro-calle170.webp',
  'patios-calera':'/circunvalar/stages/patios-calera.webp',
  'calera-guasca':'/circunvalar/stages/calera-guasca.webp',
  'salitre-cuchilla':'/circunvalar/stages/salitre-cuchilla.webp',
  'cuchilla-salitre':'/circunvalar/stages/cuchilla-salitre.webp',
  'guasca-calera':'/circunvalar/stages/guasca-calera.webp',
  'calera-patios':'/circunvalar/stages/calera-patios.webp',
  'autopista-yerbabuena':'/circunvalar/stages/autopista-yerbabuena.webp',
  'yerbabuena-salitre':'/circunvalar/stages/yerbabuena-salitre.webp',
  'autopista-salitre':'/circunvalar/stages/autopista-salitre.webp',
  'salitre-autopista':'/circunvalar/stages/salitre-autopista.webp',
  'salitre-yerbabuena':'/circunvalar/stages/salitre-yerbabuena.webp',
  'yerbabuena-autopista':'/circunvalar/stages/yerbabuena-autopista.webp',
  'caro-tocancipa':'/circunvalar/stages/caro-tocancipa.webp',
  'caro-briceno':'/circunvalar/stages/caro-briceno.webp',
  'briceno-tocancipa':'/circunvalar/stages/briceno-tocancipa.webp',
  'tocancipa-caro':'/circunvalar/stages/tocancipa-caro.webp',
  'tocancipa-briceno':'/circunvalar/stages/tocancipa-briceno.webp',
  'briceno-caro':'/circunvalar/stages/briceno-caro.webp',
  'tocancipa-sesquile':'/circunvalar/stages/tocancipa-sesquile.webp',
  'briceno-sesquile':'/circunvalar/stages/briceno-sesquile.webp',
  'sesquile-tocancipa':'/circunvalar/stages/sesquile-tocancipa.webp',
  'sesquile-briceno':'/circunvalar/stages/sesquile-briceno.webp',
  'calle92-patios':'/circunvalar/stages/rally-canelazo.webp',
  'patios-calle92':'/circunvalar/stages/rally-canelazo.webp',
  'rally-paramo':'/circunvalar/stages/rally-paramo.webp',
  'rally-camino-viejo':'/circunvalar/stages/rally-camino-viejo.webp',
  'rally-guadalupe':'/circunvalar/stages/rally-guadalupe.webp',
  'rally-canelazo':'/circunvalar/stages/rally-canelazo.webp',
  'rally-parque':'/circunvalar/stages/rally-parque.webp',
  // The circuits borrow the picture of a stage on the same roads.
  'circuitos':'/circunvalar/stages/circuitos.webp',
  'circuito-parque':'/circunvalar/stages/circuitos.webp',
  'circuito-javeriana':'/circunvalar/stages/calle72-javeriana.webp',
  'circuito-monserrate':'/circunvalar/stages/monserrate-parque.webp',
  'circuito-completo':'/circunvalar/stages/norte-sur.webp'
}
export function eventPhoto(t,car){
  if(t.andes)return assetURL(!own||!renault4&&withRenault4.includes(t.id)?'/circunvalar/photo.webp':avenue[t.id])
  return assetURL(albums[car.id]?.[t.id]?.[car.livery?.id])
}
export const stageNumber=i=>'SS '+String(i+1).padStart(2,'0')
export const distance=m=>(m/1000).toFixed(2)+' km'
const mapWidth=420,mapHeight=70
const profWidth=340,profHeight=82
const cache=new WeakMap()
const round=v=>Math.round(v*10)/10
function path(track,project){
  // At this size each pixel represents 4–9 m. Sample more densely at
  // switchbacks and include the exact endpoints, irrespective of spacing.
  let line='',s=0
  for(;;){
    const p=project(s)
    line+=(s?'L':'M')+p.x+' '+p.y
    if(s===track.length)return line
    s=Math.min(s+(Math.abs(track.points[s].curvature)>.017?2:6),track.length)
  }
}

export function itinerary(t){
  if(cache.has(t))return cache.get(t)
  const bounds=project=>{
    const values=t.points.map(project),lo=Math.min(...values),hi=Math.max(...values)
    return {lo,hi,centre:(lo+hi)*.5,span:Math.max(.001,hi-lo)}
  }
  // Align start and finish horizontally. Preserve equal scale on the axes,
  // so a tight bend on the route has the correct radius and direction.
  const start=t.points[0],last=t.points.at(-1)
  const end={x:last.x-start.x,z:last.z-start.z},d=Math.hypot(end.x,end.z)||1
  const along=p=>(p.x*end.x+p.z*end.z)/d
  const across=p=>(p.z*end.x-p.x*end.z)/d
  const length=bounds(along),lateral=bounds(across),height=bounds(p=>p.y)
  const scale=Math.min((mapWidth-24)/length.span,(mapHeight-22)/lateral.span)
  function map(s){
    const p=t.sample(clamp(s,0,t.length))
    return {x:round(mapWidth*.5+(along(p)-length.centre)*scale),y:round(mapHeight*.5+(across(p)-lateral.centre)*scale)}
  }
  function profile(s){
    const p=t.sample(clamp(s,0,t.length))
    return {x:round(profWidth*p.s/t.length),y:round(5+(profHeight-14)*(height.hi-p.y)/height.span)}
  }
  function location(s){
    s=Math.round(clamp(s,0,t.length))
    const {y,slope}=t.points[s]
    const note=t.notes.find(n=>s>=n.s&&s<n.s+n.len)
    const split=t.splits.findIndex(q=>Math.abs(s-q)<10)
    const corner=note?(note.hairpin?'Hairpin '+note.dir:note.severity+' '+note.dir):''
    const gate=s<10?'Start':s>t.length-10?'Finish':split>=0?'Split '+(split+1):''
    const sheet=note&&waterCall(t,note,localWeather(t).wetness)
    const water=sheet&&s<=sheet[0]+sheet[2]?'Water':''
    const label=[gate,corner,note?.modifier,water].filter(Boolean).join(' · ')||'Straight'
    return {s,altitude:t.startAltitude+Math.round(y),grade:Math.round(slope*100),gate,corner,label,map:map(s),profile:profile(s)}
  }
  const route={
    map,profile,location,scale,mapLine:path(t,map),profileLine:path(t,profile),
    sections:[0,...t.splits,t.length].map(location),
    hairpins:t.notes.filter(n=>n.hairpin).map(n=>location(n.s+n.len/2))
  }
  cache.set(t,route)
  return route
}

const positive=v=>(v>0?'+':v<0?'−':'')+Math.abs(v)
const dot=({x,y},r,kind='')=>`<circle cx="${x}" cy="${y}" r="${r}" class="${kind}"/>`
function mapSVG(route){
  const first=route.sections[0].map,last=route.sections.at(-1).map
  return `<svg aria-hidden="true" class="trace" viewBox="0 0 ${mapWidth} ${mapHeight}" fill="none">
    <path d="${route.mapLine}" stroke="#0a1116" stroke-width="8" stroke-linejoin="round"/>
    <path d="${route.mapLine}" stroke="currentColor" stroke-width="3.6" stroke-linejoin="round"/>
    ${route.sections.slice(1,-1).map(p=>dot(p.map,4.6,'sectorDot')).join('')}
    ${dot(first,6.6,'startDot')}
    <g transform="translate(${last.x} ${last.y})"><path d="M-1 0v-21h21v15h-21" stroke="#10171c" stroke-width="4" fill="white"/>
    <path fill="#10171c" d="M0-20h7v7h-7zm7 7h6v6h-6zm6-7h6v7h-6z"/></g>
    ${dot(last,4.75,'endDot')}
    <g class="cursorMap">${dot({x:0,y:0},8,'startDot')}</g>
  </svg>`
}
function profileSVG(route){
  const floor=profHeight
  return `<svg aria-hidden="true" class="slope" viewBox="0 0 ${profWidth} ${floor}" preserveAspectRatio="none">
    <defs><linearGradient id="hypsometric" x2="0" y2="100%"><stop stop-color="#ffbf35" stop-opacity=".48"/><stop offset="1" stop-color="#ffbf35" stop-opacity=".035"/></linearGradient></defs>
    <path d="${route.profileLine}V${floor}H0Z" fill="url(#hypsometric)"/>
    <path d="M0 ${floor}H${profWidth}" stroke="#ffffff62" stroke-width="1"/>
    ${route.sections.slice(1,-1).map(({profile:p})=>`<path d="M${p.x} 0v${floor}" stroke="#ffffff77" stroke-dasharray="4 4"/>`).join('')}
    <path d="${route.profileLine}" stroke="var(--gold)" stroke-width="2.9" fill="none" stroke-linejoin="round"/>
    ${route.sections.map(p=>dot(p.profile,4.25,'sectorDot')).join('')}
    <path class="cursorLine" d="M0 0V${floor}" stroke="white" stroke-width="2"/>
    <circle class="cursorProfile endDot" r="5.6"/>
  </svg>`
}

export function roadSurvey(track,weather=localWeather(track)){
  const r=itinerary(track),n=r.hairpins.length
  const road={asphalt:'Asphalt',gravel:'Gravel',mixed:'Asphalt and gravel'}[surfaceName(track)]
  return `<div class="fieldNotes">
    <div class="routeCaption"><h3>${icon('road')}${road}</h3>
      <span>${track.notes.length} corners${n?' · '+n+' hairpins':''}</span></div>
    ${mapSVG(r)}
    <div class="routeWeather">${icon(weather.rain>0?'rain':weather.night?'moon':'sun')}${weather.name}</div>
  </div>
  <div class="profilePlot">
    <div class="routeCaption"><h3>${icon('mountain')}Elevation</h3><span>${positive(track.elevation)} m</span></div>
    <div class="profilePlotInner" role="slider" aria-label="Inspect the stage profile" aria-valuemin="0" aria-valuemax="${track.length}" aria-valuenow="0" tabindex="0">
      ${profileSVG(r)}
      <div class="profileTooltip"></div>
    </div>
    <div class="elevRange"><span>${r.sections[0].altitude} m</span><span>${r.sections.at(-1).altitude} m</span></div>
  </div>`
}

export function bindSurvey(parent,track,onMove){
  const range=parent.querySelector('.profilePlotInner')
  const mapPoint=parent.querySelector('.cursorMap')
  const probe=parent.querySelector('.cursorProfile')
  const line=parent.querySelector('.cursorLine')
  const label=parent.querySelector('.profileTooltip')
  const data=itinerary(track)
  let station=0
  function move(s){
    const p=data.location(s)
    station=p.s
    label.textContent=`${p.s} m · ${p.label} · ${positive(p.grade)}%`
    range.setAttribute('aria-valuenow',p.s)
    range.setAttribute('aria-valuetext',label.textContent+' · '+p.altitude+' m altitude')
    mapPoint.setAttribute('transform',`translate(${p.map.x} ${p.map.y})`)
    probe.setAttribute('cx',p.profile.x)
    probe.setAttribute('cy',p.profile.y)
    line.setAttribute('transform',`translate(${p.profile.x} 0)`)
    parent.classList.add('inspectRoute')
    onMove?.(p.s)
  }
  function pointer(e){
    const rect=range.getBoundingClientRect()
    move(track.length*(e.clientX-rect.left)/rect.width)
  }
  const out=()=>{parent.classList.remove('inspectRoute');onMove?.(null)}
  range.onpointermove=pointer
  range.onpointerdown=e=>{range.setPointerCapture(e.pointerId);pointer(e)}
  range.onpointerleave=()=>{if(!range.matches(':focus-visible'))out()}
  range.onfocus=()=>move(station)
  range.onblur=out
  // Consume the navigation keys before they reach the menu's global controls.
  range.onkeydown=e=>{
    const steps={ArrowLeft:-10,ArrowRight:10,ArrowDown:-100,ArrowUp:100,Home:-track.length,End:track.length}
    if(Object.hasOwn(steps,e.code)){
      e.preventDefault();e.stopPropagation()
      move(station+steps[e.code])
    }
  }
}
