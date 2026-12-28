import {material,texture} from '../dacia1300/extSurface.js'

const paper='#fffbe9',black='#121b25'
const slant='italic 900'
function write(c,word,x,y,w,h,tint,weight=slant){
  c.save()
  c.translate(x,y)
  c.fillStyle=tint
  c.textAlign='center'
  c.textBaseline='middle'
  c.font=weight+' '+h+'px Arial, sans-serif'
  c.scale(w/c.measureText(word).width,1)
  c.fillText(word,0,0)
  c.restore()
}
function flat(c,colour,points){
  c.beginPath()
  for(const [x,y] of points)c.lineTo(x,y)
  c.closePath()
  c.fillStyle=colour
  c.fill()
}
const reverse=e=>e.id==='corb'?black:paper
const light=e=>e.id==='corb'?e.accent:paper
function block(c,x,y,width,height,colour){
  c.fillStyle=colour;c.fillRect(x,y,width,height)
}

// Draw to the actual wing and door UVs. Coordinates in millimetres
// from the axle midpoint keep the cuts aligned across the bed seam.
export function flanks(c,e,x,path){
  const a=e.accent,d=e.detail
  const sill=(h,paint)=>path(paint,[-2340,0],[2370,0],[2370,h],[-2340,h])
  if(e.id==='jar'){
    sill(457,a)
    path(a,[-1330,415],[182,457],[1278,1047],[2410,1047],[2410,0],[-400,0])
    path(paper,[-990,445],[130,494],[1106,1044],[1244,1044],[161,456],[-990,413])
    path(d,[450,732],[784,974],[997,1025],[575,788])
    path(a,[-1910,949],[-1804,904],[-775,804],[-1134,970])
    for(const z of [1752,1877,2002])path(d,[z,697],[z+129,969],[z+210,969],[z+82,697])
  }else if(e.id==='viscol'){
    sill(401,d)
    path(a,[-2290,405],[-700,415],[200,540],[915,937],[2400,997],[2400,439],[587,618],[107,428],[-871,375])
    const crest=[[265,571],[618,801],[795,717],[1049,996],[1189,920],[1422,1035],[1669,865],[1895,972],[2288,650]]
    path(a,[200,456],...crest,[2300,386],[654,589])
    path('#87cbec',[582,754],[621,790],[826,684],[1054,956],[976,783],[1116,677],[760,596])
    path(d,[923,663],[1202,757],[2312,948],[2312,985],[1181,814])
    for(const dz of [0,171,260])path(d,[-953+dz,724],[-827+dz,878],[-713+dz,898],[-825+dz,755])
  }else{
    sill(403,a)
    path(d,[-2215,556],[-492,482],[48,567],[2280,998],[1651,817],[67,521],[-435,442])
    path(a,[-2082,711],[-189,728],[189,644],[752,847],[1672,1019],[1065,1020],[113,752],[-399,831])
    for(const [i,tint] of [a,paper,d].entries()){
      const z=1741+i*88
      path(tint,[z+90,722],[z+238,990],[z+281,990],[z+144,722])
    }
  }
  path(a,[937,884],[1019,995],[1737,995],[1661,884])
  write(c,'D A C I A',x(1330),-933,582,101,reverse(e))
  write(c,'4×4',x(2061),-652,211,79,light(e))
  write(c,'R A L I U',x(2056),-593,196,40,light(e))
  path(a,[90,567],[148,695],[545,695],[480,567])
  write(c,'1304 R',x(304),-628,302,86,reverse(e))
  write(c,'1 6 V',x(-744),-553,163,41,e.id==='viscol'?a:paper)
  const flag=x(-708)
  for(const [i,tint] of ['#133886','#ffcb17','#e62722'].entries())block(c,flag-68+46*i,-790,46,74,tint)
  write(c,'R O U',flag,-682,123,41,e.id==='viscol'?black:paper,'900')
  // Fine sill guard, with a second interrupted vinyl keyline above it.
  for(const z of [-780,-75,390]){
    block(c,x(z)-104,-377,208,9,e.id==='corb'?black:d)
  }
}

export function upper(c,e){
  const a=e.accent,d=e.detail
  const draw=(tint,...pts)=>flat(c,tint,pts)
  if(e.id==='jar'){
    draw(a,[-627,-2203],[627,-2203],[399,-1533],[202,-1176],[-202,-1176],[-399,-1533])
    for(const s of [-1,1]){
      draw(paper,[s*620,-2063],[s*659,-2063],[s*298,-1168],[s*241,-1168])
      draw(d,[s*469,-1500],[s*550,-1519],[s*379,-1168],[s*329,-1168])
    }
    block(c,-670,-601,1340,1117,a)
  }else if(e.id==='viscol'){
    for(const [i,tint] of [a,d,a].entries()){
      const x=-721+i*130
      draw(tint,[x,-2081],[x+99,-2081],[x+624,-1140],[x+528,-1140])
    }
    block(c,-511,-768,149,1441,a)
    block(c,-347,-768,32,1441,d)
  }else{
    for(const s of [-1,1]){
      draw(a,[s*633,-2188],[s*512,-2188],[s*216,-1467],[s*421,-1113],[s*295,-1533])
      draw(d,[s*311,-1462],[s*498,-1135],[s*607,-1135])
      block(c,s*345,-664,117*s,1204,a)
      block(c,s*472,-664,21*s,1204,d)
    }
  }
  c.save()
  c.translate(e.id==='viscol'?173:0,-1764)
  c.rotate(Math.PI)
  const tint=e.id==='viscol'?a:light(e)
  write(c,'DACIA',0,-32,527,159,tint)
  write(c,'R A L L Y   R A I D',0,77,414,49,tint,'900')
  c.restore()
}

// The graphics use the moving tailgate's UVs so dents and the hinges
// move the enamel, bib and pinstripes as a single skin.
export function gateFinish(e){
  const map=texture(1024,320,(c,w,h)=>{
    block(c,0,0,w,h,e.colour)
    const a=e.accent,d=e.detail
    flat(c,a,[[0,38],[768,38],[606,282],[0,282]])
    flat(c,d,[[0,259],[604,259],[730,79],[657,249],[1024,229],[1024,266],[0,280]])
    for(let i=0;i<2;i++){
      const x=765+i*42
      flat(c,i?d:reverse(e),[[x,43],[x+28,43],[x-143,260],[x-172,260]])
    }
    write(c,'DACIA',338,149,479,153,reverse(e))
    write(c,'1 3 0 4   R   /   4 × 4',326,226,354,33,reverse(e),'900')
    write(c,e.number,874,147,157,144,e.id==='viscol'?a:light(e))
    const lower=c.createLinearGradient(0,177,0,320)
    lower.addColorStop(0,'rgba(87,58,22,0)')
    lower.addColorStop(1,'rgba(36,24,16,.48)')
    block(c,0,177,w,h,lower)
  })
  return material('Competition tailgate',0xffffff,.29,.145,{map})
}
