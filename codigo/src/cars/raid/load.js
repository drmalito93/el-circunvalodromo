import {batch,material,mix,seq,texture,pi} from '../dacia1300/extSurface.js'
import {running,spares} from './setup.js'

const sides=[-1,1]
function tensioner(e){
  const dye=e.id==='corb'?'#ffbf0f':e.id==='jar'?'#ff5005':'#e62215'
  const map=texture(64,1024,(c,w,h)=>{
    c.fillStyle=dye;c.fillRect(0,0,w,h)
    for(let i=0;i<64;i+=2){
      c.fillStyle=i<3||i>59?'#1f131440':'#ffe19b24'
      c.fillRect(i,0,1,h)
    }
    for(let i=0;i<h;i+=4){
      c.fillStyle='#64352328'
      c.fillRect(0,i,w,2)
      if(i%12===0){
        c.fillStyle='#ffeca7c9'
        for(const x of [6,56])c.fillRect(x,i,2,7)
      }
    }
    for(const y of [145,415,685,955]){
      c.save();c.translate(32,y);c.rotate(-pi/2)
      c.textBaseline='middle';c.textAlign='center'
      c.fillStyle='#341b10';c.font='900 26px Arial, sans-serif'
      c.fillText('1304   R',0,1)
      c.restore()
    }
  })
  return material('Woven wheel restraints',0xffffff,.82,.014,{map})
}

function hoop(b,m){
  const tube=m.steel
  const corner=s=>[[.638,.72,.663],[.633,1.017,.643],[.602,1.416,.577],
    [.592,1.475,.566],[.561,1.512,.56],[.506,1.525,.558]].map(([x,y,z])=>[x*s,y,z])
  b.line(tube,[...corner(-1),[0,1.527,.558],...corner(1).reverse()],.028,12,48)
  b.rod(tube,[-.631,.958,.647],[.631,.958,.647],.021,10)
  b.rod(tube,[-.628,.746,.669],[.626,.958,.653],.017,9)
  for(const s of sides){
    const mount=[s*.722,1.039,2.053],top=[s*.595,1.459,.57]
    // A diagonal stay and a short kick brace share a reinforced foot
    // on the rolled bed rail. The two guys pass clear of both tyres.
    b.rod(tube,top,mount,.025,12)
    b.rod(tube,[s*.59,.745,.691],[s*.658,1.245,1.327],.019,9)
    b.rod(tube,[s*.636,1.024,.64],[s*.67,1.21,1.451],.015,9)
    b.box(tube,[s*.615,.719,.685],[.121,.029,.153],.005)
    b.box(tube,[s*.717,1.031,2.071],[.078,.024,.195],.006)
    for(const z of [.633,.735])b.cyl(m.trim,[s*.571,.738,z],.011,.011,'y',6)
    for(const z of [1.999,2.136])b.cyl(m.trim,[s*.713,1.046,z],.009,.008,'y',6)
    for(const t of [.022,.49,.965]){
      const at=q=>top.map((x,i)=>mix(x,mount[i],q))
      b.rod(m.slats,at(t-.008),at(t+.008),.028,10)
      if(t===.49)b.rod(m.trim,at(t+.008),at(t+.014),.027,10)
    }
    b.box(m.steel,[s*.59,.85,.656],[.026,.218,.025],.003)
  }
}

// The wheel touches two chocks, and the web follows the common tangents
// from the anchors to its tread. A tie across the shoulders keeps the band
// from walking sideways on rough stages.
function stow(b,m,band,s,rim){
  const {y,z}=spares,x=s*spares.x,r=running.radius
  const paints=[m.rim,m.tire,m.tread,m.steel,m.trim,m.grille,m.rubber]
  for(const child of rim.children){
    const mat=paints.find(mat=>mat.name===child.material.name)
    const tyre=child.geometry.clone().scale(running.tyre/.155,r/.29,r/.29)
    // Face the dish inwards. It can be inspected through the open gate.
    if(s>0)tyre.rotateY(pi)
    b.add(mat||child.material,tyre,[x,y,z])
  }
  for(const sign of sides){
    b.box(m.steel,[x+sign*.121,.724,z+.014],[.022,.039,1.008],.004)
    b.box(m.rubber,[x+sign*.121,.803,z],[.019,.044,.351],.004)
    for(const dz of [-.182,.182]){
      b.box(m.steel,[x+sign*.121,.778,z+dz],[.023,.095,.03],.003)
      b.cyl(m.trim,[x+sign*.121,.829,z+dz],.009,.012,'y',6)
    }
    b.box(m.steel,[x,.771,z+sign*.124],[.244,.054,.071],.007,[sign*.393,0,0])
    b.box(m.rubber,[x,.788,z+sign*.117],[.231,.029,.064],.004,[sign*.393,0,0])
  }
  const pulley=.748,wrap=r+.004
  const anchor=(d,sign)=>{
    const h=pulley-y
    const a=sign*(Math.atan2(d,h)-Math.acos(wrap/Math.hypot(d,h)))
    const end=[pulley,z+sign*d]
    const path=[y+wrap*Math.cos(a),z+wrap*Math.sin(a)]
    return {a,end,path}
  }
  const front=anchor(.45,-1),back=anchor(.495,1)
  const contact=seq(34,front.a,back.a).map(a=>[y+wrap*Math.cos(a),z+wrap*Math.sin(a)])
  const track=[front.end,...contact,back.end]
  let travel=0
  const tape=track.map(([h,a],i)=>{
    if(i>0)travel+=Math.hypot(h-track[i-1][0],a-track[i-1][1])
    return [h,a,travel]
  })
  b.grid(band,[0,.09,.5,.91,1],tape,(u,[h,p])=>[x+.062*(u-.5),h,p],
    (u,[,,d])=>[u,d/travel])
  for(const a of [-.671,.65]){
    const crown=[[-.112,.244],[-.103,.291],[-.076,.335],[0,.346],[.076,.335],[.103,.291],[.112,.244]]
    b.grid(band,crown,1,([dx,d],v)=>[x+dx,y+d*Math.cos(a+.121*v),z+d*Math.sin(a+.121*v)],
      ([dx],v)=>[v,.02+(dx+.112)*.49])
  }
  for(const {end} of [front,back]){
    const [h,d]=end
    b.rod(m.trim,[x-.052,h,d],[x+.052,h,d],.007,8)
    for(const dx of [-.048,.048])b.box(m.steel,[x+dx,h-.021,d],[.009,.048,.045],.004)
  }
  // Pawl, roller and hinged aluminium lever on the aft run.
  const [dh,dz]=back.path.map((v,i)=>v-back.end[i])
  const tilt=Math.atan2(dz,dh)
  const at=(u,offset=0)=>[x+u,back.end[0]+dh*.51-offset*Math.sin(tilt),back.end[1]+dz*.51+offset*Math.cos(tilt)]
  for(const d of [-.037,.037]){
    b.box(m.trim,at(d,.005),[.008,.141,.032],.003,[tilt,0,0])
    b.box(m.trim,at(d,.024),[.008,.112,.016],.002,[tilt-.215,0,0])
  }
  b.cyl(m.steel,at(0,.006),.015,.09,'x',9)
  b.box(m.rubber,at(0,.034),[.088,.024,.02],.006,[tilt,0,0])
}

// A low service chest doubles as the support for the jack. Its entire
// footprint stays in front of the tailgate's hinge plane, even when open.
function recovery(b,m){
  const z=1.974
  b.box(m.steel,[0,.777,z],[1.097,.157,.337],.019)
  b.box(m.rubber,[0,.853,z],[1.109,.011,.351],.004)
  b.box(m.slats,[0,.873,z],[1.12,.036,.36],.008)
  for(const s of sides){
    b.box(m.trim,[s*.391,.835,z+.176],[.069,.086,.016],.005)
    b.box(m.steel,[s*.391,.83,z+.189],[.038,.052,.015],.002)
    b.cyl(m.trim,[s*.391,.845,z+.203],.007,.006,'z',6)
    b.box(m.steel,[s*.396,.905,z-.057],[.047,.048,.095],.005)
    for(const d of sides)b.cyl(m.trim,[s*.396,.921,z-.057+.038*d],.009,.02,'y',6)
  }
  for(const dx of [-.482,-.331,-.176,-.04,.111,.264,.467])
    b.box(m.steel,[dx,.894,z+.098],[.019,.009,.115],.004)
  b.box(m.trim,[0,.815,2.147],[.25,.049,.008],.004)
  b.rod(m.rubber,[-.101,.816,2.164],[.101,.816,2.164],.013,8)
  for(const s of sides)b.rod(m.steel,[s*.103,.816,2.164],[s*.103,.815,2.14],.01,8)

  b.box(m.steel,[0,.938,z-.053],[1.007,.041,.045],.004)
  for(let i=-14;i<=14;i++){
    b.box(m.grille,[i*.033,.959,z-.053],[.019,.003,.022])
    b.box(m.grille,[i*.033,.938,z-.03],[.019,.018,.002])
  }
  b.box(m.red,[-.49,.953,z-.046],[.029,.111,.192],.006)
  b.box(m.red,[-.304,.954,z-.051],[.119,.092,.081],.011)
  b.box(m.red,[-.259,.957,z-.11],[.032,.073,.131],.005)
  b.cyl(m.steel,[-.304,.98,z-.005],.023,.024,'z',8)
  b.cyl(m.trim,[-.304,.98,z+.011],.012,.013,'z',6)
  b.cyl(m.red,[.091,.983,z+.008],.015,.733,'x',9)
  b.cyl(m.rubber,[.39,.983,z+.008],.019,.156,'x',9)
  b.box(m.red,[.498,.944,z-.053],[.046,.078,.073],.005)
  for(const x of [-.167,.279]){
    const path=[[.889,-.112],[.992,-.104],[1.002,-.081],[1.002,.013],[.989,.031],[.889,.06]]
    b.grid(m.rubber,1,path,(v,[h,d])=>[x+v*.03,h,z+d])
    b.box(m.trim,[x+.015,.936,z+.045],[.038,.013,.013],.002)
  }
}

export function raidBed(m,e,rim){
  const b=batch('Service bed and twin carriers')
  const band=tensioner(e)
  hoop(b,m)
  for(const s of sides)stow(b,m,band,s,rim)
  recovery(b,m)
  return b.finish()
}
