import * as T from 'three'
import {nextNote} from '../../stages.js'
import {batch,block,canvasMap,group,mesh,ring,seeded,surface,tube} from './cabParts.js'
import {own} from '../../variant.js'
import {current} from '../../i18n.js'
import {pi,smooth} from './extSurface.js'
const perPage=5

// The paper book and the visual pace notes advance at the same marker.
// S and D are Stânga and Dreapta. On the Bogotá stages the letters follow
// the menu: I and D (izquierda, derecha) or L and R. The numbers at right are the straight
// after each turn, rounded to the closest 5 m.
export function routePage(track,s){
  const n=nextNote(track,s)
  const page=Math.floor(n/perPage)
  const previous=track.notes[page*perPage-1]
  const distance=previous?s-(previous.s+.76*previous.len):Infinity
  return {n,page,cursor:n%perPage,turn:smooth(distance/3.35)}
}

const words=()=>!own?{left:'S',right:'D',finish:'SOSIRE'}:current()==='es'?{left:'I',right:'D',finish:'LLEGADA'}:{left:'L',right:'R',finish:'FINISH'}
const ink='#1c2b3c',red='#aa2d20'
const glyphs={
  D:[[.07,0],[.04,.94],[.03,.12],[.36,.018],[.72,.11],[.88,.37],[.79,.73],[.48,.93],[-.07,1]],
  S:[[.89,.12],[.64,0],[.21,.06],[.01,.22],[.1,.39],[.56,.5],[.8,.72],[.58,.97],[.12,.99],[0,.86]],
  I:[[.5,0],[.44,.5],[.42,1]],
  L:[[.24,0],[.12,.55],[.06,.95],[.4,1],[.78,.93]],
  R:[[.06,1],[.16,.04],[.52,-.03],[.82,.16],[.7,.42],[.2,.52],[.5,.7],[.84,1]],
  1:[[.07,.28],[.51,.01],[.46,1]],
  2:[[.04,.18],[.32,.02],[.64,.06],[.78,.27],[.58,.59],[-.015,.96],[.82,.94]],
  3:[[.07,.08],[.76,.04],[.32,.43],[.69,.47],[.81,.61],[.64,.92],[.32,1],[0,.86]],
  4:[[.46,0],[-.01,.68],[.83,.64],[.58,.63],[.59,.23],[.55,.97]],
  5:[[.8,.044],[.155,.021],[.055,.46],[.43,.373],[.756,.494],[.73,.764],[.48,.97],[.18,.98],[.01,.88]],
  6:[[.67,.04],[.36,.12],[.13,.37],[.031,.76],[.18,.94],[.49,1],[.71,.82],[.72,.58],[.46,.46],[.1,.58]]
}
function inkLine(ctx,key,x,y,size,rand){
  const points=glyphs[key]
  ctx.save()
  ctx.translate(x,y)
  ctx.scale(size*.852,size)
  ctx.transform(1,.018*rand()-.029,-.12-.06*rand(),1,0,0)
  ctx.lineWidth=.084;ctx.strokeStyle=ink
  ctx.lineCap=ctx.lineJoin='round'
  ctx.beginPath()
  ctx.moveTo(...points[0])
  for(let i=1;i<points.length-1;i++){
    const [a,b]=points[i],[c,d]=points[i+1]
    ctx.quadraticCurveTo(a,b,.5*(a+c),.5*(b+d))
  }
  ctx.lineTo(...points.at(-1));ctx.stroke()
  ctx.restore()
}

function sheet(){
  const map=canvasMap(576,768,()=>{})
  const ctx=map.image.getContext('2d')
  let last,source
  function redraw(track,page){
    if(last===page&&source===track)return
    last=page;source=track
    const rand=seeded(71+page*382)
    const w=576,h=768
    ctx.fillStyle='#efe6cc';ctx.fillRect(0,0,w,h)
    for(let i=0;i<4700;i++){
      ctx.fillStyle=rand()<.4?'#725a4a12':'#fffced5c'
      ctx.fillRect(rand()*w,rand()*h,rand()*9,2)
    }
    for(let x=14;x<w;x+=26){
      ctx.fillStyle='#2d56883a';ctx.fillRect(x,0,1.3,h)
    }
    for(let y=19;y<h;y+=26){
      ctx.fillStyle='#2d568841';ctx.fillRect(0,y,w,1.8)
    }
    ctx.fillStyle='#b2312364';ctx.fillRect(75,0,2,h)
    ctx.textAlign='left'
    ctx.font='bold 34px Arial';ctx.fillStyle=ink
    ctx.fillText(track.name.toUpperCase(),92,65,338)
    ctx.fillStyle=red;ctx.font='bold 28px Arial';ctx.fillText('0'+(page+1),475,64)
    ctx.fillRect(89,82,428,4)
    for(let i=0;i<perPage;i++){
      const index=i+page*perPage
      const note=track.notes[index],next=track.notes[index+1]
      const x=121+rand()*18,y=117+i*128+rand()*8
      if(!note){
        ctx.fillStyle=red;ctx.font='bold italic 59px Arial';ctx.fillText(words().finish,x,y+62,240)
        for(let a=0;a<5;a++)for(let b=0;b<3;b++)
          if(!((a+b)%2))ctx.fillRect(391+a*21,y+b*21,21,21)
        break
      }
      inkLine(ctx,words()[note.dir],x,y,89,rand)
      inkLine(ctx,note.severity,x+88,y-5,85,rand)
      if(note.hairpin||note.severity===1){
        ctx.lineWidth=7;ctx.strokeStyle=red;ctx.beginPath()
        ctx.ellipse(x+58,y+39,115,55,-.075,0,pi*2);ctx.stroke()
        ctx.font='italic bold 73px Arial';ctx.fillStyle=red;ctx.fillText('!',318,y+68)
      }
      const straight=(next?.s??track.length)-note.s-note.len
      ctx.fillStyle=ink;ctx.font='italic bold 53px Arial';ctx.fillText(Math.round(straight/5)*5,382,y+68)
      ctx.fillRect(378,y+79,109,3)
    }
    const shade=ctx.createLinearGradient(0,0,70,0)
    shade.addColorStop(0,'#1c130a80');shade.addColorStop(.4,'#1c130a20')
    shade.addColorStop(1,'#1c130a00')
    ctx.fillStyle=shade;ctx.fillRect(0,0,70,768)
    map.needsUpdate=true
  }
  return {map,redraw}
}

export function roadbook(parent,m){
  const book=group(parent),binding=group(book)
  book.name='Navigator book'
  const board=new T.MeshStandardMaterial({color:0x492d20,roughness:.648})
  const leaves=new T.MeshStandardMaterial({color:0xbeb394,roughness:.865})
  const current=sheet(),last=sheet()
  const stock=map=>new T.MeshStandardMaterial({map,roughness:.925})
  block(binding,board,.195,.254,.006,0,0,-.013,.002)
  block(binding,leaves,.185,.246,.01,0,0,-.005,.0013)
  for(const s of [-1,1]){
    for(let i=0;i<4;i++)
      block(binding,leaves,.1875,.246,.0007,s*.00063,s*.0003,-.0012-i*.0024)
  }
  const bend=(u,v)=>.0036*Math.exp(-u*21)+.006*u*u*(v-.5)+.0014*Math.sin(5*u+v)
  surface(binding,stock(current.map),26,8,(u,v)=>[(u-.5)*.186,(v-.5)*.246,.0028+bend(u,v)])
  for(let j=0;j<19;j++){
    const y=.115-j*.01277
    ring(binding,m.graphite,.011,.00086,-.094,y,-.002,18).rotation.x=.5*pi
    mesh(binding,new T.CircleGeometry(.0025,10),m.seam,-.083,y,.0054)
  }
  const pad=group(binding,.091,.004,-.009,-.071,.024,-.042)
  tube(pad,m.lacquer,.00381,[[.008,-.071,0],[.008,.078,0]],1,6)
  tube(pad,m.metal,.00397,[[.008,-.071,0],[.008,-.056,0]],1,10)
  mesh(pad,new T.ConeGeometry(.00376,.014,7),leaves,.008,.085,0)
  mesh(pad,new T.ConeGeometry(.0012,.004,7),m.black,.008,.092,0)
  batch(binding)
  const turning=group(book,-.088,0,.005)
  const leaf=stock(last.map)
  leaf.side=T.DoubleSide
  surface(turning,leaf,18,8,(u,v)=>[u*.176,(v-.5)*.244,.018*Math.sin(pi*u)+.006*u*v])
  const marker=group(book,0,0,.0061)
  block(marker,m.lacquer,.012,.014,.001,-.07,0,0,.0004)
  block(marker,m.lacquer,.016,.005,.001,-.065,0,0,.0004)
  return {book,mark(track,s){
    if(!track)return
    const {page,cursor,turn}=routePage(track,s)
    current.redraw(track,page)
    turning.visible=page>0&&turn<1
    if(turning.visible){
      last.redraw(track,page-1)
      turning.rotation.y=-pi*turn
      turning.scale.x=1-smooth((turn-.76)*4.17)
    }
    marker.position.y=.0715-cursor*.041
  }}
}
