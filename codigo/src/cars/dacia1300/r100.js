// Paint and castings for the privateer 1.6. Graphics in millimetres,
// projected through the same UVs as the other three body finishes.
import {tau} from './extSurface.js'
import {gordiniScript} from './renault.js'
const cream='#f9f4e3',ink='#111926',red='#cc2919',yellow='#ffbd17'
function print(c,label,x,y,size,span,col=ink,weight='900'){
  c.font=weight+' '+size+'px Arial, sans-serif'
  c.textAlign='center'
  c.textBaseline='middle'
  c.fillStyle=col
  c.fillText(label,x,y,span)
}
function roundel(c,x,y,r,num='8'){
  c.save()
  c.translate(x,y)
  c.scale(r/220,r/220)
  for(const [radius,col] of [[225,cream],[219,ink],[214,cream]]){
    c.fillStyle=col
    c.beginPath();c.arc(0,0,radius,0,tau);c.fill()
  }
  print(c,num,0,21,num.length===1?393:300,332)
  c.restore()
}

export function competitionDeck(c,w,h,vertical,gordini){
  c.save()
  c.translate(w*.5,h*.5)
  c.scale(-w/2000,-h/(vertical?1000:4800))
  if(gordini){
    c.fillStyle=cream
    for(const x of [256,376])c.fillRect(x,-2400,88,4800)
    if(!vertical){
      roundel(c,-83,-340,260,'12')
    }
    c.restore()
    return
  }
  // The split stripe on the driver's side continues over the boot lip.
  for(const [x,width,col] of [[234,17,cream],[273,125,cream],[409,26,yellow],[435,26,red],[472,10,cream]]){
    c.fillStyle=col
    c.fillRect(x,-2400,width,4800)
  }
  if(!vertical){
    roundel(c,-26,-355,293)
    c.translate(-109,1470)
    c.fillStyle=cream
    c.fillRect(-216,-83,432,161)
    c.fillStyle=red
    c.fillRect(-211,-78,422,56)
    print(c,'C A R P A Ț I',0,-44,48,397,cream)
    print(c,'RALIUL  •  ROMÂNIEI',0,31,42,397)
  }
  c.restore()
}

export function competitionDoors(c,w,h,s,gordini,renault){
  c.save()
  c.scale(w/4800,h/1000)
  c.translate(2400,0)
  if(gordini){
    roundel(c,s*352,419,218,'12')
    for(const y of [626,664]){
      c.fillStyle=cream
      c.fillRect(-805,y,1538,24)
    }
    if(renault){
      gordiniScript(c,1120*s,302,72,300,cream)
      print(c,'RENAULT 12',-s*500,585,44,330,cream)
      c.restore()
      return
    }
    c.fillStyle=ink
    c.fillRect(1120*s-101,274,202,48)
    print(c,'G O R D I N I',1120*s,300,35,183,cream)
    c.restore()
    return
  }
  // Wide waist stripe tucks underneath the roundel. Keep print clear
  // of the rear cut line and the two different heights of the arches.
  c.fillStyle=cream
  c.fillRect(-2400,400,4800,82)
  c.fillRect(-2400,494,4800,10)
  c.fillStyle=yellow;c.fillRect(-2400,378,4800,16)
  c.fillStyle=red;c.fillRect(-2400,362,4800,16)
  roundel(c,s*337,435,226)
  print(c,'D A C I A',-s*530,447,76,404,ink,'italic 900')
  print(c,'R 1 0 0',s*1111,307,47,179,cream,'italic 900')
  print(c,'P I T E Ș T I',-s*540,561,40,343,cream)
  c.restore()
}

// A shallow magnesium dish with eight hollow-backed spokes, a machined
// flange and the original three wheel studs. Preserve the 13-inch bead.
export function competitionWheel(b,m,lathe){
  lathe(m.rim,[[-.067,.169],[-.016,.139],[.037,.139],[.068,.15],[.078,.155],[.079,.163]],48)
  lathe(m.chrome,[[.068,.175],[.076,.174],[.082,.171],[.081,.162],[.077,.158],[.064,.153]],48)
  lathe(m.rim,[[.022,.069],[.051,.077],[.075,.068],[.081,.047],[.073,.025],[.064,.003]],36)
  b.cyl(m.steel,[.008,0,0],.122,.017,'x',36)
  lathe(m.trim,[[.019,.12],[.021,.116],[.021,.091],[.018,.086]],36)
  for(let i=0;i<8;i++){
    const a=tau*i/8
    b.grid(m.rim,[0,.09,.26,.55,.88,1],14,(t,q)=>{
      const r=.06+t*.089,turn=q*tau
      const x=.051-.009*t+.021*Math.sin(turn)*(1-.39*t)
      const z=(.024-.01*t+.012*t**4)*Math.cos(turn)
      return [x,r*Math.cos(a)-z*Math.sin(a),z*Math.cos(a)+r*Math.sin(a)]
    })
  }
  for(let i=0;i<3;i++){
    const a=tau*(i+.22)/3
    const y=.061*Math.cos(a),z=.061*Math.sin(a)
    b.cyl(m.grille,[.077,y,z],.015,.009,'x',12)
    b.cyl(m.chrome,[.085,y,z],.01,.016,'x',6)
  }
  b.cyl(m.steel,[.081,0,0],.029,.026,'x',24)
  b.cyl(m.chrome,[.094,0,0],.022,.004,'x',24)
  b.cyl(m.red,[.096,0,0],.018,.003,'x',16)
}
