import {own} from '../../variant.js'
import {fitPlate} from './bogotaPlate.js'
import {buildTail} from './rear.js'
import {formNose} from './bonnet.js'
import {panelY} from './extBody.js'
import {fitHeadlight} from './headlight.js'
import * as THREE from 'three'
import { plateFrame, pi, mix, seq, inset, outline } from './extSurface.js'

function face(x,y,z,w,h,sign) {
  return (u,v,d)=>[x+sign*(u-.5)*w,y+(v-.5)*h,z+d*sign]
}
function plate(b,m,f,y,z) {
  if(own)return fitPlate(b,m,0,y,z+f*.018,f)
  plateFrame(b,m.rubber,[0,y,z],[.506,.129,.034],f)
  plateFrame(b,m.chrome,[0,y,z+f*.015],[.488,.116,.013],f)
  inset(b,m.plate,face(0,y,z+f*.025,.477,.108,f),.016,.054,8,36)
}

function frontBumper(b,m) {
  const f=-1,z=-2.035,y=.397
  const corners=[[-.837,-.217],[-.832,-.142],[-.807,-.086],[-.766,-.049],[-.689,-.027],[-.42,-.001],
    [0,.01],[.42,-.001],[.689,-.027],[.766,-.049],[.807,-.086],[.832,-.142],[.837,-.217]]
  const path=new THREE.CatmullRomCurve3(corners.map(([a,c])=>new THREE.Vector3(a*.924,y,z+f*c)))
  const shape=[[.034,-.04],[.043,.006],[.041,.028],[.035,.035],[.028,.04],[.015,.043],
    [0,.045],[-.015,.044],[-.027,.041],[-.035,.038],[-.043,.03],[-.043,-.021]]
  function point(t,h,out) {
    const p=path.getPoint(t), n=path.getTangent(t)
    return [p.x-n.z*f*out,y+h,p.z+n.x*f*out]
  }
  b.grid(m.bumper,72,shape,(t,[h,out])=>point(t,h,out),(t,[h])=>[t,.5+h/.087])
  b.line(m.classic?m.trim:m.rubber,seq(65).map(t=>point(t,-.002,.044)),m.classic?.002:.005,6,89)
  for(const s of [-1,1]) {
    b.box(m.rubber,[s*.773,y,z-f*.216],[.079,.088,.011],.005)
    const x=s*(m.tour?.496:m.classic?.381:.40)
    b.box(m.steel,[x,y,z-f*.049],[.099,.062,.123],.005)
    b.box(m.chrome,[x,y,z+f*.04],[.069,.207,.074],.022)
    b.box(m.rubber,[x,y,z+f*.059],[.063,.212,.075],.017,[-f*.10,0,0])
    const bolt=point(s>0?.76:.24,.009,.041)
    b.cyl(m.steel,bolt,.011,.011,'z',14)
    b.cyl(m.chrome,[bolt[0],bolt[1],bolt[2]-.006],.008,.008,'z',6)
  }
}

export function auxiliary(b,m,x,y,r,beam=Math.abs(x)<.2,z=-2.109,foot=.397) {
  b.box(m.steel,[x,(foot+y)*.5,z+.061],[.038,Math.abs(y-foot)+.024,.037],.006)
  b.blob(m.steel,[x,y,z+.03],[r,r,.065],null,24)
  b.cyl(m.chrome,[x,y,z],r,.038,'z',40,r*.99)
  b.cyl(m.rubber,[x,y,z-.018],r*.923,.009,'z',32)
  b.cyl(m.chrome,[x,y,z-.024],r*.883,.006,'z',32)
  b.add(m.chrome,new THREE.TorusGeometry(r*.943,.0055,6,36),[x,y,z-.019])
  // UVs on the disk are planar so the flutes stay parallel.
  const g=new THREE.CircleGeometry(r*.827,36)
  const p=g.attributes.position
  p.setZ(0,.009)
  g.computeVertexNormals()
  b.add(beam?m.beam:m.spot,g,[x,y,z-.028],[0,pi,0])
  for (const s of [-1,1]) b.box(m.trim,[x+r*s*.971,y,z],[.009,.023,.032],.003)
}

// Lozenge in the middle of the grille, 56 by 69 mm as on the Renault 4.
function lozenge(b,m){
  b.rod(m.steel,[0,.627,-2.047],[0,.627,-2.0],.01,10)
  b.grid(m.badge,1,1,(u,v)=>[(.5-u)*.056,.627+(v-.5)*.069,-2.05])
}

function front(b,m,lid,beam) {
  const grille=(u,v,d)=>[(.5-u)*(1.396+.035*v),.532+.213*v,-2.001-d]
  inset(b,m.grille,grille,.069,.489,22)
  b.line(m.rubber,outline(grille,.069,.489,-.003,9,23),.012,8,145,true)
  const bevel=outline((u,v)=>[u,v],.069,.489,0,9,27)
  bevel.push(bevel[0])
  // One continuous brushed channel. Its ends are wider where the
  // surround turns around each light and returns to the front wing.
  function frame([u,v],[width,d]){
    const x=(u-.5)*2,y=(v-.5)*2
    const scale=Math.max(0,Math.abs(x)-.85)/.15
    const r=width*(1+.82*scale)
    return grille(u+r*x*.71,v+r*y*4.68,d)
  }
  b.grid(m.trim,bevel,[[.005,-.009],[.008,.013],[.007,.019],[.005,.023],[0,.024],
    [-.005,.023],[-.008,.02],[-.009,.015],[-.009,-.002]],frame)
  b.line(m.chrome,bevel.slice(0,-1).map(uv=>frame(uv,[.003,.024])),.0017,6,137,true)
  b.grid(m.grille,44,14,(u,v)=>[.79*(u-.5),.537+.201*v,-2.006])
  // The slats continue into a shallow fan on each side of the
  // radiator. Their ends turn back toward the lamp seats.
  for(let i=0;i<7;i++){
    const y=.557+i*.0276
    const fin=(x,[up,reach])=>{
      const s=Math.max(0,(Math.abs(x)-.361)/.056)
      return [x,y+up+s*(i-3)*.003,-2.016-reach+.014*s]
    }
    const xs=seq(34,-.417,.417)
    b.grid(m.slats,xs,[[-.004,-.016],[-.004,.003],[-.002,.007],[.001,.008],[.004,.007],[.005,-.014]],fin)
  }
  for(const s of [-1,1]) {
    for(let i=1;i<=5;i++)b.box(m.slats,[s*i*.073,.641,-2.014],[.006,.191,.013])
    fitHeadlight(b,m,s)
    // The thin amber indicator sits just under the lamp.
    b.box(m.rubber,[s*.565,.486,-1.998],[.17,.071,.026],.012)
    b.box(m.chrome,[s*.565,.486,-2.01],[.162,.066,.016],.007)
    for (const [px,width,mat] of [[.599,.082,m.amber],[.523,.066,m.clear]]) {
      const domed=(u,v)=>[s*px+(.5-u)*width,.486+(v-.5)*.056,
        -2.019-.004*Math.sin(u*pi)*Math.sin(v*pi)]
      inset(b,mat,domed,.059,.14,4)
      b.cyl(m.trim,[s*(px+(px>.55 ? .031 : -.018)),.486,-2.024],.0037,.003,'z',8)
    }
    for(let i=0;i<3;i++)b.box(m.grille,[s*.165,.467+i*.023,-1.993],[.148,.015,.013],.006)

    if(m.classic)continue
    // Hood catch and hairpin.
    const y=panelY(.588,-1.819)
    lid.cyl(m.chrome,[s*.588,y+.001,-1.819],.031,.007,'y',22,.031)
    lid.cyl(m.steel,[s*.588,y+.009,-1.819],.009,.018,'y',9)
    lid.line(m.chrome,[[s*.58,y+.014,-1.815],[s*.546,y+.019,-1.819],
      [s*.552,y+.02,-1.833],[s*.584,y+.013,-1.823]],.0033)
  }
  for(let i=0;i<3;i++)b.box(m.grille,[0,.467+i*.023,-1.993],[.148,.015,.013],.006)
  if(m.renault)lozenge(b,m)
  else{
    // Early 1300s carried a small Pitești badge inside a wide chrome U.
    b.line(m.chrome,[[-.093,.736,-2.047],[-.077,.658,-2.047],[-.063,.584,-2.047],[-.044,.57,-2.047],[0,.569,-2.047],[.044,.57,-2.047],[.063,.584,-2.047],[.077,.658,-2.047],[.093,.736,-2.047]],.0078,8,52)
    const shield=(u,v,d)=>[(.5-u)*.056*(1-(1-v)**3*.83),.619+.072*v,-2.041-d]
    inset(b,m.badge,shield,.054,.04,7)
    b.line(m.chrome,outline(shield,.054,.04,.004,3,7),.0025,6,42,true)
  }
  b.form(formNose)
  if(lid!==b)lid.form(formNose)
  b=beam
  frontBumper(b,m)
  if(!m.classic&&!m.gordini)for(const s of [-1,1]){
    if(m.tour){
      auxiliary(b,m,s*.21,.538,.093,true)
      auxiliary(b,m,s*.359,.261,.089,false)
    }else{
      auxiliary(b,m,s*.101,.484,.086)
      auxiliary(b,m,s*.294,.483,.084)
    }
  }
  if(m.classic||m.gordini)plate(b,m,-1,.392,-2.083)
  else if(m.tour)plate(b,m,-1,.375,-2.105)
  else plate(b,m,-1,.307,-2.046)
}

export function buildTrim(b,m,lid=b,fore=b,aft=b,boot=b) {
  front(b,m,lid,fore)
  buildTail(b,m,aft,boot)
}
