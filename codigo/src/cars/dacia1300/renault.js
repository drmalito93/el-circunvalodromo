import {SRGBColorSpace,TextureLoader} from 'three'
import {assetURL} from '../../assetBytes.js'

// Badges for the Renault 12 Gordini. Everything is drawn here, in the same
// canvases as the Dacia marks they stand in for.
const rhomb=(c,x,y,r)=>{
  c.beginPath()
  for(const [a,b] of [[0,-1],[.76,0],[0,1],[-.76,0]])c.lineTo(x+a*r,y+b*r)
  c.closePath()
}
// Nested lozenge with a folded, two-tone band.
export function diamond(c,x,y,r,light='#f2f0e6',dark='#9aa0a3',hole='#15181b'){
  rhomb(c,x,y,r);c.fillStyle=light;c.fill()
  c.beginPath()
  for(const [a,b] of [[0,-1],[.76,0],[0,1]])c.lineTo(x+a*r,y+b*r)
  c.closePath();c.fillStyle=dark;c.fill()
  rhomb(c,x,y,r*.71);c.fillStyle=hole;c.fill()
  c.lineWidth=r*.055;c.strokeStyle=light
  rhomb(c,x,y,r*.53);c.stroke()
}
// The badge on the grille of Dr Malito's Renault 4.
export function grilleBadge(){
  const map=new TextureLoader().load(assetURL('/circunvalar/rombo.webp'))
  map.colorSpace=SRGBColorSpace
  map.anisotropy=8
  return map
}
export const gordiniScript=(c,x,y,size,span,colour)=>{
  c.font='italic 900 '+size+'px Arial, sans-serif'
  c.textAlign='center';c.textBaseline='middle';c.fillStyle=colour
  c.fillText('Gordini',x,y,span)
}
