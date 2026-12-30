import {own} from '../../variant.js'
import {bogotaPlate} from './bogotaPlate.js'
import {grilleBadge} from './renault.js'
import {paintQuarters,paintRoof,paintTail} from './breakPaint.js'
import {coatSides,coatTop} from '../coachworks/colours.js'
import {competitionDeck,competitionDoors} from './r100.js'
import { material, texture, tau } from './extSurface.js'
import { tourDeck, tourDoors, tourVisor } from './tour.js'
import { deckSeam } from './extBody.js'
import {pressedLens} from './headlight.js'
import {lampsFor} from '../coachworks/lens.js'
import { DoubleSide, MeshPhysicalMaterial } from 'three'

const ivory='#f3e8d5'
const red='#c61c12'
const ink='#101316'
const paper='#fffcf2'

// Draw the far pane first, then increase reflection at grazing angles on
// the near pane. The existing PMREM supplies both sky and ground reflections.
function glazing() {
  const glass=material('Smoked safety glass',0x3e5559,.073,.68,{
    transparent:true,opacity:.44,depthWrite:false
  })
  glass.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec2 paneUV;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      paneUV = uv;
      #include <begin_vertex>
    `)
    shader.fragmentShader='varying vec2 paneUV;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
      float incidence = abs(dot(normal, normalize(vViewPosition)));
      float rim = pow(1.0 - clamp(incidence, 0.0, 1.0), 2.35);
      vec2 border = min(paneUV, 1.0 - paneUV) * vec2(2.4,1.0);
      float edge = 1.0 - smoothstep(0.0, 0.08, min(border.x,border.y));
      #ifdef FLIP_SIDED
        outgoingLight *= 0.15;
        diffuseColor.a = 0.42;
      #else
        outgoingLight += reflectedLight.indirectSpecular * 1.15;
        outgoingLight *= 1.0 - edge * 0.65;
        diffuseColor.a = min(0.97, 0.45 + 0.53 * rim + edge * 0.43);
      #endif
      #include <opaque_fragment>
    `)
  }
  return glass
}
function centered(c,label,x,y,max,size,color,weight='bold',family='Arial, sans-serif') {
  c.textAlign='center'
  c.textBaseline='middle'
  c.fillStyle=color
  c.font=weight+' '+size+'px '+family
  c.fillText(label,x,y,max)
}

function seeded(seed) {
  return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
}

function shade(c,x,y,rx,ry,strength,base='32,23,15') {
  c.save()
  c.translate(x,y)
  c.scale(rx,ry)
  const g=c.createRadialGradient(0,0,.1,0,0,1)
  g.addColorStop(0,'rgba('+base+','+strength+')')
  g.addColorStop(1,'rgba('+base+',0)')
  c.fillStyle=g
  c.fillRect(-1,-1,2,2)
  c.restore()
}

function spray(c,random,x,y,size,alpha,direction=0) {
  c.fillStyle=random()>.36?'#624834':'#946e48'
  c.globalAlpha=alpha
  if(size<1.6) c.fillRect(x,y,size,size)
  else {
    c.beginPath()
    c.ellipse(x,y,size*.8,size*.43,direction+random()*.4,0,tau)
    c.fill()
    c.fillRect(x+size*1.1,y-.16*size,size*.22,size*.31)
  }
}

export function deck(vertical=false,entry) {
  return texture(1024,vertical?512:2048,(c,w,h)=>{
    c.fillStyle=entry?.colour||ivory
    c.fillRect(0,0,w,h)
    if(entry?.family)return coatTop(c,w,h,entry,vertical)
    if(entry?.estate){
      if(!vertical)paintRoof(c,w,h,entry)
    }else if(entry?.works)competitionDeck(c,w,h,vertical,entry.gordini)
    else if(entry?.id==='tour'){
      if(!vertical)tourDeck(c,w,h)
    }else if(!entry?.roadTrim){
      c.translate(w*.5,0)
      c.scale(w*.5,1)
      c.fillStyle=red
      for(const s of [-1,1]) {
        c.fillRect(s*.023,0,s*.160,h)
        c.fillRect(s*.201,0,s*.013,h)
      }
      c.resetTransform()
    }
    const rng=seeded(91201)
    if(vertical) {
      // Occlusion in the pressing around the plate and below each bezel.
      shade(c,w*.5,h*.41,w*.278,h*.15,.22)
      for(const s of [-1,1]){
        shade(c,w*(.5+s*.299),h*.377,w*.098,h*.086,.43)
        shade(c,w*(.5+s*.32),h*.47,w*.059,h*.052,.38)
      }
      shade(c,w*.5,h*.313,w*.498,11,.39)
      shade(c,w*.5,h*.6,w*.95,72,.72)
      shade(c,w*.5,h*.686,w,.136*h,.35)
      if(!entry?.roadTrim)for (let i=0;i<4200;i++) spray(c,rng,w*rng(),h*(.735-rng()**2*.42),.55+3.1*rng()**4,.15+rng()*.45)
    } else {
      // Draw the join at the bottom of the pressed groove. Mipmaps keep
      // the hairline continuous as its projected width drops below a pixel.
      for (const [a,b] of [[-1.99,-1.003],[2.18,1.514]]) {
        if(entry?.estate&&a>0)continue
        c.beginPath()
        for(const sign of [-1,1]) {
          for(let j=0;j<=60;j++) {
            const z=a+(b-a)*(sign<0?j:60-j)/60
            c.lineTo((.5+sign*deckSeam(z)/2)*w,(.5+z/4.8)*h)
          }
        }
        c.strokeStyle='rgba(43,32,23,.16)';c.lineWidth=5.5;c.stroke()
        c.strokeStyle='rgba(35,25,18,.85)';c.lineWidth=2;c.stroke()
      }
      for(const s of [-1,1]) {
        if(!entry?.roadTrim)shade(c,w*(.5+s*.294),h*.121,23,18,.55)
        shade(c,w*(.5+s*.356),h*.075,43,305,.14)
      }
      shade(c,w*.5,h*.326,455,37,.37)
      if(entry?.estate)shade(c,w*.5,h*.866,442,16,.144)
      else shade(c,w*.5,h*.81,418,34,.28)
      if(!entry?.roadTrim)for(let i=0;i<2260;i++) {
        const z=rng()<.75?.085+rng()**2*.198:.958-rng()**3*.097
        spray(c,rng,w*rng(),z*h,.41+1.93*rng()**4,.18+rng()*.31,1.3)
      }
    }
  })
}

function bumperSkin(clean) {
  return texture(1536,128,(c,w,h)=>{
    c.fillStyle='#eeeef1'; c.fillRect(0,0,w,h)
    if(clean)return
    const rng=seeded(70379)
    for(let i=0;i<2700;i++) {
      spray(c,rng,w*rng(),h*(1-rng()**1.7),.56+rng()**4*5,.13+rng()*.63)
    }
  })
}

// Molded lettering and bead ribs are integral to the sidewall and turn
// with the tire. The center is hidden by the pressed steel wheel.
function sidewall(raid=false,renault=false) {
  return texture(1024,1024,(c,w,h)=>{
    const rng=seeded(5721)
    c.fillStyle='#32312e'
    c.fillRect(0,0,w,h)
    for(let i=0;i<6200;i++) spray(c,rng,w*rng(),h*rng(),.9+3.15*rng()**4,.09+rng()*.42)
    c.globalAlpha=1
    c.translate(512,512)
    for(const r of [308,315,321,330,337,344,352,419,424,432,442,457,465]){
      c.beginPath()
      c.arc(0,0,r,0,tau)
      c.strokeStyle='#1b1b1c'
      c.lineWidth=4
      c.stroke()
      c.beginPath()
      c.arc(0,0,r+2,0,tau)
      c.strokeStyle='#484741'
      c.lineWidth=2
      c.stroke()
    }
    for(let i=0;i<4;i++) {
      const word=(raid?['CARPAȚI','GRAVEL','215/70 R15','ROMÂNIA']:['VICTORIA','RADIAL','155 R 13',renault?'TUBELESS':'ROMANIA'])[i]
      const size=i%2===0?47:35
      for (let k=0;k<word.length;k++) {
        c.save()
        c.rotate(i*tau*.25+(k-(word.length-1)*.5)*.09)
        centered(c,word[k],0,-380,33,size,'#0e1010','900')
        centered(c,word[k],-1,-384,33,size,'#777269','900')
        centered(c,word[k],0,-382,33,size,raid&&!(i%2)?'#bbb39b':'#4c4a46','900')
        c.restore()
      }
    }
    for(let i=0;i<164;i++) {
      c.rotate(tau/164)
      c.fillStyle='#393834';c.fillRect(0,-461,3,14)
    }
  })
}

function stampedSteel() {
  return texture(512,512,c=>{
    const rng=seeded(9017)
    c.translate(256,256)
    const g=c.createRadialGradient(0,0,1,0,0,255)
    for (const [t,color] of [[0,'#817970'],[.26,'#dcd7cd'],[.46,'#c6c1b6'],[.51,'#afafa9'],
      [.56,'#787066'],[.645,'#c1b9ae'],[.72,'#b1aa9f'],[.778,'#6b6259'],[.87,'#d7cfc2'],[1,'#a49d92']]){
      g.addColorStop(t,color)
    }
    c.fillStyle=g;c.fillRect(-256,-256,512,512)
    for (let i=0;i<12;i++){
      c.rotate(tau/12)
      shade(c,172,0,24,44,.89)
      if(i%4===3) shade(c,89,0,34,32,.81)
    }
    for(let i=0;i<1800;i++) {
      const a=tau*rng(),r=199+(rng()-.5)*rng()*100
      spray(c,rng,Math.sin(a)*r,Math.cos(a)*r,.63+rng()**4*3.1,.07+rng()*.52)
    }
  })
}

// Project onto the real door panels. The two sides read correctly from outside.
function livery(s,entry) {
  return texture(3072,640,(c,w,h)=>{
    c.fillStyle=entry?.colour||ivory
    c.fillRect(0,0,w,h)
    const p=z=>2.4-s*z
    if(entry?.family)return coatSides(c,w,h,s,entry)
    if(entry?.estate)paintQuarters(c,w,h,s,entry)
    else if(entry?.works)competitionDoors(c,w,h,s,entry.gordini,entry.renault)
    else if(entry?.id==='tour')tourDoors(c,w,h,s)
    else if(!entry?.roadTrim){
      const stripe=z=>.443+.007*z
      c.scale(w/4.8,h)
      c.translate(p(0),stripe(0))
      c.rotate(-s*.007)
      c.fillStyle=red
      c.fillRect(-2.4,-.039,4.8,.078)
      c.fillRect(-2.4,.054,4.8,.017)
      c.save()
      c.scale(.001,.001)
      centered(c,'DACIA',-s*465,4,284,72,paper,'italic 900')
      c.restore()
      c.resetTransform()
      c.scale(w/4.8,h)
      c.translate(p(-.302),.408)
      c.scale(.001,.001)
      for(const [color,r] of [[red,227],[paper,221]]) {
        c.fillStyle=color; c.beginPath(); c.arc(0,0,r,0,tau); c.fill()
      }
      centered(c,'17',-5,19,282,340,ink,'900')
      c.translate(-s*920,-133)
      c.fillStyle='#153979';c.fillRect(-74,-20,32,49)
      c.fillStyle='#ffcb1c';c.fillRect(-42,-20,32,49)
      c.fillStyle=red;c.fillRect(-10,-20,32,49)
      centered(c,'RO',66,6,76,45,ink)
    }
    // Fine road dust fades toward the tops of the doors.
    c.resetTransform()
    const scale=w/4.8
    // The road car arrives washed. Recess shadows remain, while the
    // four actual tyres add their own trails of water and dirt.
    if(entry?.roadTrim){
      for(const z of [-1.22,1.22])shade(c,p(z)*scale,.68*h,283,z<0?262:214,.38)
      for(const z of [.076,.953])shade(c,p(z)*scale,.158*h,83,22,.39)
      if(s<0)shade(c,p(-.627)*scale,.09*h,37,35,.23)
      return
    }
    const haze=c.createLinearGradient(0,.32*h,0,.8*h)
    haze.addColorStop(0,'rgba(91,65,41,0)')
    haze.addColorStop(.58,'rgba(89,60,37,.06)')
    haze.addColorStop(.93,'rgba(86,61,44,.28)')
    haze.addColorStop(1,'rgba(54,34,22,.55)')
    c.fillStyle=haze;c.fillRect(0,.32*h,w,.68*h)
    const random=seeded(2982+s)
    for(const z of [-1.22,1.22]){
      shade(c,p(z)*scale,.68*h,306,z<0?291:242,.45)
      shade(c,p(z+.41)*scale,.766*h,321,135,.26,'79,47,19')
      shade(c,p(z+.71)*scale,.714*h,370,56,.19,'158,107,62')
    }
    for(const z of [.076,.943]){
      shade(c,p(z)*scale,.158*h,83,22,.36)
    }
    shade(c,p(-.623)*scale,.146*h,68,35,.28)
    for(let i=0;i<4500;i++) {
      spray(c,random,random()*w,h*(.81-.55*random()**2.64),.8+random()**4*4,.08+random()*.35,s*.3)
    }
    // Spray fans trail the tire, with coarser fragments near the wheel well.
    for(const z of [-1.22,1.22]) {
      for(let i=0;i<4800;i++) {
        const run=random()**1.84, a=random()**1.55*1.65
        const r=.34+run*.86, y=.306+(.31+run*.31)*Math.sin(a)-run*.226
        const size=.6+random()**4*(7.4-run*4)
        spray(c,random,scale*p(z+r*Math.cos(a)),(1-y)*h,size,.19+random()*.49,s*(a-.27))
      }
      for(let i=0;i<1500;i++) {
        const a=random()*1.92+1.3, r=.335+random()**2*.18
        const x=scale*p(z+r*Math.cos(a)), y=h*(.696-r*(z<0?1:.817)*Math.sin(a))
        spray(c,random,x,y,.48+random()**4*4.5,.1+random()*.5,s*.16)
      }
    }
  })
}

function enamelBadge(family) {
  return texture(256,320,(c,w,h)=>{
    if(family==='sport'||family==='pickup'){
      const truck=family==='pickup'
      const edge=truck?'#e4e6eb':'#c3c4c0'
      c.fillStyle=edge;c.fillRect(0,0,w,h)
      c.fillStyle='#16191b'
      c.fillRect(11,10,w-22,h-14)
      c.fillStyle=edge;c.fillRect(19,22,w-38,67)
      centered(c,'DACIA',128,60,205,58,'#101214','900')
      if(truck)for(let y=107;y<245;y+=15){
        c.fillStyle='#4a4f55';c.fillRect(15,y,226,3)
      }
      return
    }
    c.fillStyle='#19365b';c.fillRect(0,0,w,h)
    c.fillStyle='#e7e4c9'
    c.fillRect(16,21,224,69)
    centered(c,'U A P',128,60,194,57,'#19365b','900')
    c.fillStyle='#e7e4c9'
    // Eagle with spread wings on the early Pitești badge.
    for(const s of [-1,1]) {
      c.save(); c.translate(128,0); c.scale(s,1)
      c.beginPath()
      for (const [x,y] of [[1,161],[46,112],[110,105],[78,127],[108,124],[76,147],
        [99,146],[61,169],[91,167],[31,204],[12,194],[1,205]]) c.lineTo(x,y)
      c.fill()
      c.restore()
    }
    c.beginPath()
    for (const [x,y] of [[119,162],[108,118],[148,122],[161,140],[138,135],[140,184],[160,230],[96,228],[117,186]]) c.lineTo(x,y)
    c.fill()
    c.fillRect(73,245,110,5)
  })
}

function plate(tour,classic,works,gordini,registration,family,city) {
  if(own)return bogotaPlate(registration,false,city)
  return texture(1024,232,(c,w,h)=>{
    if(family==='pickup'){
      c.fillStyle=paper;c.fillRect(0,0,w,h)
      c.strokeStyle=ink;c.lineWidth=7;c.strokeRect(9,9,w-18,h-18)
      c.fillStyle='#184293';c.fillRect(13,13,105,h-26)
      for(const [i,t] of ['#13306a','#f7ce0d','#d21a25'].entries()){
        c.fillStyle=t;c.fillRect(24+27*i,39,27,54)
      }
      centered(c,'RO',66,165,83,56,paper,'bold')
      centered(c,registration,561,124,845,200,ink,'bold')
      return
    }
    const type=tour||classic?ink:paper
    c.fillStyle=tour||classic?paper:ink;c.fillRect(0,0,w,h)
    c.strokeStyle=type;c.lineWidth=7;c.strokeRect(12,12,w-24,h-24)
    centered(c,registration||(gordini?'1-AG-0812':works?'2-AG-1565':classic?'1-AG-1970':tour?'1-AG-1978':'1-AG-1300'),w/2,126,934,215,type,'bold')
    for(const x of [37,w-37]) {
      c.fillStyle='#717267';c.beginPath();c.arc(x,h/2,9,0,tau);c.fill()
    }
  })
}

function spotLens() {
  return texture(384,384,(c,w,h)=>{
    c.translate(w*.5,h*.5)
    c.scale(w*.5,h*.5)
    const g=c.createRadialGradient(0,.08,.02,0,0,1)
    for(const [p,color] of [[0,'#fffde6'],[.11,'#fffed9'],[.18,'#987746'],[.27,'#fcf5dd'],[.44,'#c9b797'],
      [.63,'#7f786b'],[.81,'#d3c8b3'],[.87,'#8a806b'],[.94,'#e4d7b6'],[1,'#464039']]) g.addColorStop(p,color)
    c.fillStyle=g;c.fillRect(-1,-1,2,2)
    const sheen=c.createLinearGradient(0,-1,0,1)
    sheen.addColorStop(0,'rgba(32,34,41,0.88)')
    sheen.addColorStop(.35,'rgba(12,17,23,0.15)')
    sheen.addColorStop(.47,'rgba(29,23,19,0.45)')
    sheen.addColorStop(.69,'rgba(255,241,185,0.22)')
    sheen.addColorStop(1,'rgba(38,28,21,0.79)')
    c.fillStyle=sheen;c.fillRect(-1,-1,2,2)
    shade(c,0,.082,.46,.54,.88,'255,255,242')
    shade(c,0,.17,.89,.16,.71,'255,240,201')
    for(let i=0;i<33;i++) {
      const x=-1+2*i/33
      c.fillStyle='rgba(25,21,18,0.53)'
      c.fillRect(x,-1,.017,2)
      c.fillStyle='rgba(255,255,255,0.68)'
      c.fillRect(x+.017,-.83,.009,1.62)
      if(i%3===0) {
        c.fillStyle='rgba(40,31,20,.36)'
        c.fillRect(x-.04,-1,.037,2)
      }
    }
    for(let i=0;i<7;i++) {
      c.fillStyle='rgba(65,62,47,.35)';c.fillRect(-1,i*.31-.93,2,.012)
      c.fillStyle='rgba(255,255,255,.6)';c.fillRect(-1,i*.31-.918,2,.008)
    }
    shade(c,.015,.082,.174,.196,.97,'255,255,255')
    c.scale(.01,.01)
    centered(c,'ROMANIA',0,48,68,11,'#534e40')
  })
}

function prism() {
  return texture(320,192,(c,w,h)=>{
    const g=c.createRadialGradient(w/2,h/2,4,w/2,h/2,w*.61)
    for(const [f,v] of [[0,'#fffede'],[.14,'#eeeecc'],[.31,'#b9b2a1'],[.4,'#e5e3d6'],[.61,'#989391'],[.88,'#6a605e'],[1,'#433836']]) g.addColorStop(f,v)
    c.fillStyle=g; c.fillRect(0,0,w,h)
    for(let i=0;i<w;i+=14) {
      c.fillStyle='rgba(25,20,19,.4)';c.fillRect(i,0,5,h)
      c.fillStyle='rgba(253,248,241,.71)';c.fillRect(i+5,0,3,h)
    }
    for(let i=0;i<h;i+=12) {
      c.fillStyle='rgba(15,13,9,.18)';c.fillRect(0,i,w,4)
      c.fillStyle='rgba(255,250,242,.5)';c.fillRect(0,i+5,w,2)
    }
    const beam=c.createLinearGradient(0,0,0,h)
    for (const [t,alpha] of [[0,.5],[.12,.02],[.3,.16],[.73,0],[1,.59]])beam.addColorStop(t,'rgba(15,9,7,'+alpha+')')
    c.fillStyle=beam;c.fillRect(0,0,w,h)
    c.fillStyle='rgba(255,250,246,.49)';c.fillRect(0,17,w,5)
    c.fillStyle='rgba(255,255,255,.38)';c.fillRect(0,h-34,w,3)
  })
}

function polished(name,color,roughness,map=null){
  const chrome=material(name,color,roughness,.925,{map})
  chrome.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      outgoingLight += reflectedLight.indirectSpecular * 0.62;
      #include <opaque_fragment>
    `)
  }
  return chrome
}

// Lenses of the four extra lamps. The Renault 4 wears the same set.
export function spotLamps(){
  const map=spotLens()
  const lamp=(name,color,intensity)=>material(name,0xf9f4e3,.14,.27,{
    map,emissiveMap:map,bumpMap:map,bumpScale:.00021,
    emissive:color,emissiveIntensity:intensity
  })
  return {spot:lamp('Auxiliary lights',0xffce88,1.67),beam:lamp('Driving lights',0xffb85c,2.8)}
}

export function paint(entry) {
  const tour=entry?.id==='tour'
  const micro=prism()
  const classic=!!entry?.roadTrim
  const makePaint=(name,map=null,color=0xffffff)=>new MeshPhysicalMaterial({
    name,color,map,roughness:classic?.225:.30,metalness:classic?.015:.18,
    clearcoat:classic?.83:1,clearcoatRoughness:classic?.065:.086,
    envMapIntensity:classic?1.06:1.55,ior:classic?1.47:1.65,side:DoubleSide
  })
  const makeLens=(name,color)=>material(name,color,.21,.095,{map:micro,bumpMap:micro,bumpScale:.00012,
    emissiveMap:micro,emissive:color,emissiveIntensity:color===0xff7004 ? .31 : .11})
  const works=!!entry?.works
  const gordini=!!entry?.gordini
  const plates=plate(tour,classic,works,gordini,entry?.registration,entry?.family,entry?.city)
  return {
    family:entry?.family,raid:!!entry?.raid,estate:!!entry?.estate,rack:entry?.rack?entry.id:null,
    hatch:entry?.estate?makePaint('Tailgate enamel',texture(1536,768,(c,w,h)=>{
      c.fillStyle=entry.colour;c.fillRect(0,0,w,h)
      paintTail(c,w,h,entry)
      shade(c,w*.5,h*.411,w*.267,h*.125,.48)
      shade(c,w*.5,h*.601,w*.84,h*.152,.52)
      for(const s of [-1,1]){
        shade(c,w*(.5+s*.347),h*.398,w*.072,h*.191,.51)
        shade(c,w*(.5+s*.174),h*.422,w*.065,h*.119,.57)
      }
    })):null,
    classic,tour,works,gordini,renault:!!entry?.renault,lettering:tour?tourVisor():null,
    deck:makePaint(entry?.family?entry.model+' upper panels':entry?.estate?'Break bonnet and roof':classic?'Carmin bonnet and roof':tour?'Tour bonnet and roof':'Racing stripes',deck(false,entry)),
    ends:makePaint('Front and rear valances',deck(true,entry)),
    arch:makePaint('Rolled arch lip',null,entry?.colour||ivory),
    side:[makePaint('Driver’s livery',livery(-1,entry)),makePaint('Passenger’s livery',livery(1,entry))],
    ivory:makePaint(entry?.family?entry.model+' enamel':entry?.estate?'Break enamel':classic?'Carmin enamel':tour?'Tour enamel':gordini?'French blue enamel':works?'Cobalt enamel':'Ivory enamel',null,entry?.colour||ivory),
    red:material('Signal red',red,.26,.16),
    trim:material('Satin aluminum',0xc7c5c0,.29,.76,{envMapIntensity:1.2}),
    rim:entry?.raid?material('Powder coated rally wheel',0xebeadc,.316,.428):works?material('Cast magnesium',0xd6c6a9,.386,.65):classic?material('Silver steel wheel',0xc2c3bd,.39,.57):
      material('Stamped steel wheel',0xffffff,.315,.66,{map:stampedSteel()}),
    cap:classic?polished('Domed hubcap',0xe8ecef,.132):null,
    bumper:polished('Chrome with road dust',0xffffff,.137,bumperSkin(classic)),
    chrome:polished('Polished chrome',0xf3f6f5,.097),
    rubber:material('Window rubber',0x101212,.64,.03),
    steel:material('Blued steel',0x393e40,.35,.58),
    grille:material('Shadows and cavities',0x090a0a,.88),
    seals:material('Panel joints',0x605850,.5,.18),
    seat:material('Black vinyl',0x222020,.49),
    pad:material('Seat panels',0x3f3c38,.64),
    lining:material('Cream headlining',0xc9bb99,.78),
    windows:glazing(),
    plate:material(own?'Colombian plates':'Romanian plates',0xffffff,.43,.06,{map:plates}),
    badge:entry?.renault?material('Renault grille badge',0xffffff,.34,.35,{map:grilleBadge(),alphaTest:.5}):
      makePaint(entry?.family?'Dacia shield':'UAP shield',enamelBadge(entry?.family)),
    rearPlate:material('Rear registration',0xfbf9ed,.44,.08,{map:plates,emissive:0xffe6c6,
      emissiveMap:plates,emissiveIntensity:.01}),
    garnet:material('Ruby lens border',0x662014,.24,.13),
    reflex:makeLens('Rear reflector',0xfd3c1f),
    indicator:makeLens('Rear indicator',0xf58517),
    reverse:makeLens('Reversing lights',0xf5edda),
    head:pressedLens(),
    slats:entry?.family==='sport'?material('Louvred mask',0x17191b,.66,.02):material('Louvred mask',0x191c1e,.427,.25),
    ...spotLamps(),
    visor:material('Smoked visor',0x2a211b,.16,.5),
    brake:makeLens('Stop lenses',0xe82511),
    tail:makeLens('Tail lenses',0xef2112),
    amber:makeLens('Turn indicators',0xff7004),
    clear:makeLens('Clear lenses',0xd1d1be),
    ...lampsFor(entry?.family),
    tire:material('Tire compound',0xffffff,.82,.02,{map:sidewall(entry?.raid,entry?.renault)}),
    tread:material('Tread edge',0x302d28,.84)
  }
}
