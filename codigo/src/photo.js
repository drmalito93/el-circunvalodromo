import {own} from './variant.js'
// Capture immediately after drawing. WebGL can discard the frame as soon as
// control returns to the browser. The HUD is drawn separately and stays out.
export function saveFrame(canvas,label,done=()=>{}){
  const filename=(own?'Circunvalodromo - ':'1300Rally - ')+label+'.jpg'
  canvas.toBlob(blob=>{
    if(!blob){done(false);return}
    const link=document.createElement('a')
    link.href=URL.createObjectURL(blob)
    link.download=filename
    document.body.append(link)
    link.click()
    link.remove()
    setTimeout(()=>URL.revokeObjectURL(link.href),30000)
    done(true)
  },'image/jpeg',.965)
}
