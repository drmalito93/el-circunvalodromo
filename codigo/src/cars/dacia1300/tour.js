// An original Carpathian rally entry, inspired by the yellow factory
// Dacia 1300s of 1978. All artwork is specified in millimetres.
import {texture,material} from './extSurface.js'

const black='#181919',stock='#fcf8e9',vermilion='#c42315'
function type(c,text,x,y,w,h,colour=black){
  c.font='900 '+h+'px Arial, sans-serif'
  c.fillStyle=colour
  c.textAlign='center'
  c.textBaseline='middle'
  c.fillText(text,x,y,w)
}
function outline(c,x,y,w,h,colour=black,line=3){
  c.strokeStyle=colour
  c.lineWidth=line
  c.strokeRect(x,y,w,h)
}

function shield(c){
  c.save()
  c.lineJoin='round'
  c.translate(0,1535)
  c.beginPath()
  c.moveTo(-235,-71)
  c.lineTo(-113,-82)
  c.bezierCurveTo(-39,-150,39,-150,113,-82)
  c.lineTo(235,-71)
  c.lineTo(215,92)
  c.quadraticCurveTo(0,127,-215,92)
  c.closePath()
  c.fillStyle=vermilion
  c.fill()
  c.strokeStyle=black;c.lineWidth=16;c.stroke()
  c.strokeStyle=stock;c.lineWidth=11;c.stroke()
  type(c,'1978',0,-82,124,39,stock)
  type(c,'RALIUL CARPAȚILOR',0,-31,414,49,stock)
  c.fillStyle=stock;c.fillRect(-193,3,386,5)
  type(c,'11',0,59,135,105,stock)
  type(c,'S I B I U',-136,56,89,29,stock)
  type(c,'B R A Ș O V',138,56,99,29,stock)
  c.restore()
}
export function tourDeck(c,w,h){
  c.save()
  // The text should read correctly to someone standing in front of the car.
  c.translate(w*.5,h*.5)
  c.scale(-w/2000,-h/4800)
  c.fillStyle=stock
  c.fillRect(-338,-690,676,681)
  outline(c,-328,-680,656,661)
  type(c,'11',-10,-330,590,700)
  c.save()
  c.translate(0,1856)
  outline(c,-568,-74,1136,148,black,9)
  c.fillStyle=black
  for(const s of [-1,1])c.fillRect(410*s,-72,156*s,144)
  type(c,'DACIA 1300',0,8,734,157)
  c.restore()
  shield(c)
  c.restore()
}

function roundType(c,label,angle,radius,span){
  c.save()
  c.rotate(angle)
  const step=span/(label.length-1)
  c.rotate(-span/2)
  for(const letter of label){
    type(c,letter,0,-radius,20,24)
    c.rotate(step)
  }
  c.restore()
}

export function tourDoors(c,w,h,s){
  c.save()
  c.scale(w/4800,h/1000)
  c.translate(2400+s*326,432)
  c.fillStyle=stock
  c.fillRect(-268,-266,536,532)
  outline(c,-262,-260,524,520,black,2)
  type(c,'D A C I A',0,-224,361,67,vermilion)
  c.translate(0,16)
  c.strokeStyle=black
  for(const r of [160,196]){
    c.lineWidth=3
    c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.stroke()
  }
  roundType(c,'R A L I U L   C A R P A Ț I L O R',0,177,2.77)
  roundType(c,'R O M Â N I A   •   1 9 7 8',Math.PI,177,2.53)
  for(const sign of [-1,1]){
    c.beginPath();c.arc(178*sign,0,8,0,Math.PI*2);c.fill()
  }
  type(c,'11',-5,17,230,286)
  c.fillStyle=vermilion
  c.fillRect(-242,205,484,29)
  type(c,'S I B I U    •    F Ă G Ă R A Ș    •    B R A Ș O V',0,221,432,22,stock)
  c.translate(-s*878,-253)
  for(const [i,tint] of ['#172f79','#edbf21',vermilion].entries()){
    c.fillStyle=tint;c.fillRect(-39+26*i,-16,26,47)
  }
  type(c,'R O',91,8,75,46)
  c.restore()
}

export function tourVisor(){
  const map=texture(1024,176,(c,w,h)=>{
    type(c,'D A C I A',w/2,h*.558,w-20,210,stock)
  })
  return material('Tour windscreen lettering',0xffffff,.37,.09,{map,alphaTest:.49})
}
