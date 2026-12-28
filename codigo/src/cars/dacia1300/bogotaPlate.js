import {inset,plateFrame,tau,texture} from './extSurface.js'

// The plate worn by the Renault 4: 330 mm wide, black on yellow, with a
// rounded rim, two bolts at the top and the city underneath. Taxis and other
// public transport carry it on white. Until 1991 the city was a Distrito Especial.
const width=.33,height=.165
export const bogotaPlate=(registration,publicService=false,city='BOGOTA D.C.')=>texture(1024,512,(c,w,h)=>{
  c.fillStyle=publicService?'#f3f3ee':'#fac40a';c.fillRect(0,0,w,h)
  c.strokeStyle='#0f0f0f';c.lineWidth=19;c.beginPath();c.roundRect(19,19,w-38,h-38,24);c.stroke()
  for(const x of [.22,.78])for(const [r,tone] of [[12,'#3c3728'],[8,'#8c8c8c']]){
    c.fillStyle=tone;c.beginPath();c.arc(w*x,40,r,0,tau);c.fill()
  }
  // Stretch the glyphs to a set box, so every system font gives one size.
  const line=(text,y,tall,wide)=>{
    c.font='bold 200px "Liberation Sans Narrow","Arial Narrow",Arial,sans-serif'
    const m=c.measureText(text),left=m.actualBoundingBoxLeft,up=m.actualBoundingBoxAscent
    const scale=tall/(up+m.actualBoundingBoxDescent),across=wide/(left+m.actualBoundingBoxRight)
    c.save();c.translate((w-wide)/2,y);c.scale(across,scale);c.fillText(text,left,up);c.restore()
  }
  c.fillStyle='#0f0f0f';c.textAlign='left';c.textBaseline='alphabetic'
  line(registration,81,248,900)
  line(city,379,59,444)
})

export function fitPlate(b,m,x,y,z,end){
  plateFrame(b,m.rubber,[x,y,z],[width+.006,height+.006,.012],end)
  inset(b,end<0?m.plate:m.rearPlate,(u,v,d)=>[x+end*(u-.5)*width,y+(v-.5)*height,z+end*(.0075+d)],.008,.02,4)
}
