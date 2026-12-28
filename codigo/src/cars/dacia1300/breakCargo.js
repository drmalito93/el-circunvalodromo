import * as T from 'three'
import {batch,material,texture,seq,pi,tau} from './extSurface.js'
import {breakHinge} from './breakProfile.js'
import {luggageFinish} from './cargoSurfaces.js'

const axis=new T.Vector3(1,0,0),up=new T.Vector3(0,1,0)
const pivot=new T.Vector3(...breakHinge)
function telescopes(group,m){
  const rods=[]
  const tube=(name,r,mat)=>{
    const mesh=new T.Mesh(new T.CylinderGeometry(r,r,1,10),mat)
    mesh.name=name;mesh.castShadow=true;mesh.receiveShadow=true
    group.add(mesh)
    return mesh
  }
  for(const s of [-1,1])rods.push({
    fixed:new T.Vector3(s*.581,.802,1.971),
    pin:new T.Vector3(s*.56,1.151,1.87).sub(pivot),
    barrel:tube('Liftgate stay',.012,m.steel),
    sleeve:tube('Liftgate sleeve',.009,m.trim),
    piston:tube('Liftgate piston',.006,m.chrome)
  })
  const delta=new T.Vector3()
  return angle=>{
    for(const {fixed,pin,barrel,sleeve,piston} of rods){
      delta.copy(pin).applyAxisAngle(axis,angle).add(pivot).sub(fixed)
      const length=delta.length()
      delta.normalize()
      // Split the 392 mm stroke over two nested stages, each short enough
      // to fit in the 303 mm barrel with overlap when fully extended.
      const centre=(length+.303)*.5
      for(const [part,start,end] of [[barrel,0,.303],[sleeve,.302,centre],[piston,centre-.001,length]]){
        part.position.copy(fixed).addScaledVector(delta,(start+end)*.5)
        part.scale.y=end-start
        part.quaternion.setFromUnitVectors(up,delta)
      }
    }
  }
}

function trimBay(b,m){
  // Inside edge of the opening and arch of the roof lining.
  b.box(m.seat,[0,1.355,1.643],[1.146,.053,.085],.018)
  for(const s of [-1,1]){
    const rib=[[.567,.56,2.104],[.588,.755,2.122],[.588,.92,2.017],
      [.561,1.137,1.851],[.548,1.316,1.708],[.502,1.351,1.658],[0,1.372,1.637]]
    b.line(m.rubber,rib.map(([x,y,z])=>[s*x,y,z]),.014,8,42)
    b.box(m.seat,[s*.566,1.297,1.68],[.018,.11,.094],.008,[-.5,0,0])
    b.box(m.steel,[s*.406,1.361,1.695],[.073,.022,.091],.008)
    b.cyl(m.trim,[s*.406,1.372,1.71],.013,.09,'x',9)
  }
  // Reinforced swages in the wheel tubs and stainless protection on the sill.
  for(const s of [-1,1]){
    for(let i=0;i<6;i++)b.box(m.seat,[s*.499,.606,1.046+i*.088],[.012,.102,.018],.005)
    b.box(m.rubber,[s*.598,.727,1.788],[.076,.373,.344],.022)
    b.box(m.seat,[s*.557,.724,1.796],[.013,.219,.246],.006)
    for(const z of [1.71,1.882])for(const y of [.644,.806])b.cyl(m.steel,[s*.549,y,z],.005,.006,'x',9)
    b.rod(m.steel,[s*.609,.807,1.948],[s*.581,.802,1.971],.01,8)
    b.blob(m.trim,[s*.581,.802,1.971],[.014,.014,.014])
    for(const z of [1.352,1.899]){
      b.box(m.steel,[s*.457,.572,z],[.091,.011,.036],.003)
      b.line(m.trim,[[s*.48,.573,z],[s*.477,.604,z],[s*.444,.604,z],[s*.44,.573,z]],.004,7,9)
    }
  }
  b.box(m.seat,[0,.77,.964],[1.339,.413,.094],.036,[.218,0,0])
  for(let i=-13;i<=13;i++)b.box(m.pad,[i*.044,.768,1.011],[.003,.282,.003],0,[.218,0,0])
  b.box(m.trim,[0,.544,2.117],[1.124,.013,.069],.005)
  for(const z of [2.096,2.112,2.128])b.rod(m.steel,[-.541,.551,z],[.541,.551,z],.0023)
  b.box(m.rubber,[0,.551,2.123],[.13,.027,.059],.008)
  b.line(m.trim,[[-.024,.55,2.123],[-.021,.6,2.123],[.021,.6,2.123],[.024,.55,2.123]],.005,9,13)
}
function innerDoor(b,m){
  b.box(m.seat,[0,.642,2.117],[1.173,.278,.043],.019)
  b.box(m.rubber,[0,.794,2.091],[1.138,.061,.05],.019,[.591,0,0])
  b.box(m.seat,[0,.859,2.057],[1.127,.124,.038],.017,[-.68,0,0])
  b.box(m.chrome,[0,.645,2.078],[.203,.024,.021],.007)
  for(const s of [-1,1]){
    b.box(m.steel,[s*.09,.645,2.088],[.019,.043,.039],.007)
    b.rod(m.steel,[s*.561,1.152,1.883],[s*.56,1.151,1.87],.012,8)
    b.blob(m.trim,[s*.56,1.151,1.87],[.015,.015,.015])
    for(const y of [.535,.746])for(let i=0;i<4;i++)b.cyl(m.steel,[s*(.093+i*.149),y,2.094],.005,.008,'z',10)
  }
  b.box(m.steel,[0,.516,2.106],[.097,.058,.066],.008)
}

export function fitCargo(shell,boot,m,entry,rim){
  const fixed=batch('Break luggage compartment'),swing=batch('Tailgate lining')
  innerDoor(swing,m)
  trimBay(fixed,m)
  const spare=pack(fixed,m,entry)
  const cabin=fixed.finish(),panel=swing.finish()
  if(spare){
    const wheel=rim.clone()
    wheel.name='Secured spare wheel'
    wheel.position.set(-.158,.652,1.628)
    wheel.rotation.z=pi/2
    cabin.add(wheel)
  }
  shell.add(cabin);boot.add(panel)
  const move=telescopes(cabin,m)
  return (angle,inspection)=>{
    cabin.visible=panel.visible=!!inspection||Math.abs(angle)>.008
    if(cabin.visible)move(angle)
  }
}

// Luggage is built for inspection or while the stage loads. All props
// share the height of the rubber mat.
const deck=.569
function stencil(b,[x,y,z],w,h,title,small,colour='#962c20',ground='#f1e9d5'){
  const map=texture(512,160,(c,W,H)=>{
    c.fillStyle=ground;c.fillRect(0,0,W,H)
    c.strokeStyle=colour;c.lineWidth=7;c.strokeRect(10,9,W-20,H-18)
    c.textAlign='center';c.fillStyle=colour
    c.font='italic 800 94px "Barlow Condensed",sans-serif'
    c.fillText(title,256,98,460)
    c.font='700 36px "Barlow Condensed",sans-serif'
    c.fillText(small,256,137,436)
    for(let i=1;i<1657;i++){
      c.fillStyle=i%4?'#6c4a2927':'#f9efcb56'
      c.fillRect((i*13.1713)%W,(i*67.1227)%H,i%4+1,1)
    }
  })
  b.grid(material('Stencilled identification',0xffffff,.64,.04,{map}),1,1,
    (u,v)=>[x+w*(u-.5),y+h*(v-.5),z])
}

function chest(b,m,finish,x,z,label,detail){
  const y=deck+.132
  b.box(finish,[x,y,z],[.358,.26,.448],.026)
  b.box(m.rubber,[x,y+.063,z],[.362,.012,.452],.005)
  b.box(finish,[x,y+.099,z],[.362,.068,.452],.016)
  stencil(b,[x,y+(finish.name==='Stores'?.009:-.041),z+.225],.207,.069,label,detail)
  for(const s of [-1,1]){
    const a=x+s*.13
    b.box(m.trim,[a,y+.061,z+.229],[.041,.079,.011],.004)
    b.box(m.steel,[a,y+.055,z+.237],[.025,.051,.011],.003)
    b.rod(m.chrome,[a-.022,y+.04,z+.243],[a+.022,y+.04,z+.243],.004)
    for(const i of [-1,1])b.box(m.steel,[a,deck+.023,z+i*.195],[.062,.044,.054],.007)
    b.box(m.chrome,[x+s*.083,y+.14,z],[.033,.013,.046],.003)
    b.rod(m.steel,[x+s*.083,y+.142,z],[x+s*.086,y+.166,z+.042],.006)
  }
  b.rod(m.rubber,[x-.09,y+.166,z+.042],[x+.09,y+.166,z+.042],.011,12)
}

function suitcase(b,m,leather,x,z){
  const brass=material('Brass latches',0xe8c470,.32,.71)
  b.box(leather,[x,deck+.116,z],[.656,.232,.428],.042)
  b.box(m.seat,[x,deck+.147,z],[.66,.018,.432],.009)
  b.box(leather,[x,deck+.189,z],[.66,.087,.432],.028)
  for(const s of [-1,1]){
    const a=x+.222*s
    b.box(brass,[a,deck+.136,z+.218],[.061,.042,.008],.003)
    b.box(brass,[a,deck+.146,z+.224],[.026,.041,.009],.004)
    b.box(m.rubber,[x+s*.089,deck+.116,z+.22],[.033,.034,.014],.005)
    b.box(brass,[x+s*.087,deck+.116,z+.23],[.017,.02,.018],.005)
    b.box(m.rubber,[x+s*.265,deck+.235,z],[.028,.005,.394],.002)
    b.box(m.rubber,[x+s*.265,deck+.118,z+.216],[.028,.198,.005],.002)
    for(const k of [-1,1])b.blob(brass,[x+s*.304,deck+.205,z+k*.192],[.031,.033,.031],null,9)
  }
  b.line(leather,[[-.09,.225],[-.076,.267],[-.052,.273],[.052,.273],[.076,.267],[.09,.225]]
    .map(([dx,dz])=>[x+dx,deck+.118,z+dz]),.012,8,18)
  stencil(b,[x-.159,deck+.071,z+.215],.128,.045,'MAMAIA','MAREA NEAGRĂ','#1b4554')
}

function parcels(b){
  const paper=luggageFinish('Kraft paper',0xb78a58,'paper'),twine=material('Parcel twine',0xe8c689,.81,0)
  const folds=material('Paper folds',0x735332,.86,0)
  const waybill=material('Waybill',0xfbf3d8,.84,0,{map:texture(384,224,(c,w,h)=>{
    c.fillStyle='#ffefd6';c.fillRect(0,0,w,h)
    c.fillStyle='#193142';c.font='700 36px "Barlow Condensed",sans-serif'
    c.fillText('COLET POȘTAL',18,47)
    c.font='500 22px "Barlow",sans-serif';c.fillText('Nr. 01378',21,85)
    for(let i=0;i<5;i++)c.fillRect(19,98+i*25,339,2)
    c.strokeStyle='#ac2e1b';c.lineWidth=7;c.fillStyle='#ac2e1b'
    c.translate(282,81);c.rotate(-.246)
    for(const r of [63,54]){c.beginPath();c.arc(0,0,r,0,tau);c.stroke()}
    c.textAlign='center';c.font='700 31px "Barlow Condensed",sans-serif'
    c.fillText('AG',0,-9)
    c.font='700 20px "Barlow Condensed",sans-serif';c.fillText('12.VI.76',0,19)
  })})
  function parcel(x,y,z,w,h,d,n){
    b.box(paper,[x,y+h*.5,z],[w,h,d],.009)
    for(const a of [-1,1]){
      const xx=x+w*.262*a
      for(const sign of [-1,1]){
        const zz=z+sign*(d*.5+.0011)
        const tip=[x+w*a*.343,y+h*.496,zz]
        for(const v of [.005,h-.005])b.rod(folds,[x+w*a*.485,y+v,zz],tip,.0013)
        b.rod(twine,[xx,y,zz],[xx,y+h,zz],.0022)
      }
      b.rod(twine,[xx,y+h+.001,z-d*.5],[xx,y+h+.001,z+d*.5],.002)
      b.rod(twine,[x+w*a*.5,y,z],[x+w*a*.5,y+h,z],.0022)
    }
    const tx=x-w*.262,ty=y+h
    b.blob(twine,[tx,ty+.004,z],[.008,.005,.006])
    for(const s of [-1,1])b.line(twine,[[tx,ty+.004,z],[tx-.014,ty+.012,z+s*.012],
      [tx-.026,ty+.005,z+s*.014],[tx-.012,ty+.003,z+s*.006],[tx+.008,ty+.004,z],[tx+.03,ty+.002,z-s*.016]],.0016,5,15)
    b.rod(twine,[x-w*.5,y+h+.001,z],[x+w*.5,y+h+.001,z],.0022)
    b.grid(waybill,1,1,(u,v)=>[x+w*.38*(u-.5)+.003*v,y+h+.0012,z+d*(.438-.321*v)+.004*u])
    stencil(b,[x,y+h*.46,z+d*.5+.001],w*.42,w*.14,n,'POȘTA ROMÂNĂ','#173c65')
  }
  parcel(-.221,deck,1.492,.47,.183,.576,'PITEȘTI')
  parcel(-.186,deck+.185,1.491,.382,.123,.418,'BRAȘOV')
  parcel(.222,deck,1.558,.354,.217,.457,'BUCUREȘTI')
  parcel(.241,deck+.219,1.53,.278,.113,.335,'SIBIU')
  parcel(.103,deck,1.925,.582,.15,.248,'CLUJ')
}

// The last 14 cm between the strapped spare and the sill take a compact
// foot pump. Its gauge reads zero with the hose clipped into the frame.
function tyrePump(b,m,paint){
  const z=2.006
  for(const s of [-1,1]){
    b.box(m.steel,[-.137,.588,z+.053*s],[.44,.027,.014],.004)
    b.box(m.rubber,[-.337,.577,z+.052*s],[.081,.018,.02],.004)
    b.rod(m.trim,[-.328,.601,z+.053*s],[.071,.683,z+.053*s],.008)
    b.cyl(m.steel,[-.328,.601,z+.058*s],.015,.026,'z',11)
  }
  b.cyl(paint,[-.169,.63,z],.033,.218,'x',19)
  b.cyl(m.chrome,[-.005,.63,z],.012,.133,'x',14)
  for(const x of [-.279,-.061])b.cyl(m.trim,[x,.63,z],.036,.013,'x',20)
  b.box(m.rubber,[.045,.687,z],[.1,.022,.126],.007,[0,0,.199])
  for(let i=0;i<6;i++)b.rod(m.pad,[i*.015,.691+i*.003,z-.054],[i*.015,.691+i*.003,z+.054],.0032)
  b.line(m.rubber,[[-.279,.631,z],[-.373,.629,1.99],[-.419,.709,1.992],
    [-.344,.737,2.018],[-.185,.727,1.991],[-.038,.712,1.957],[.008,.739,1.96]],.006,9,38)
  b.cyl(m.chrome,[-.269,.686,z+.056],.043,.044,'z',24)
  b.cyl(m.rubber,[-.269,.686,z+.079],.039,.004,'z',24)
  const dial=texture(196,196,c=>{
    c.translate(98,98)
    c.fillStyle='#efe6d1';c.beginPath();c.arc(0,0,96,0,tau);c.fill()
    c.font='700 18px "Barlow",sans-serif';c.textAlign='center'
    c.fillStyle='#252221';c.fillText('bar',0,37)
    for(let i=0;i<=30;i++){
      const a=(i/30-.5)*4.7
      c.save();c.rotate(a)
      c.fillRect(-1.7,-88,3.4,i%5?7:17)
      c.restore()
      if(!(i%5))c.fillText(i/5,57*Math.sin(a),6-57*Math.cos(a))
    }
    c.fillStyle='#bb220c';c.rotate(-2.35);c.fillRect(-3,-74,6,97)
  })
  const face=material('Foot pump pressure gauge',0xffffff,.34,.1,{map:dial,alphaTest:.5})
  b.grid(face,1,1,(u,v)=>[-.269+.074*(u-.5),.686+.074*(v-.5),z+.082])
}

// A small padded throwing ring leans against the Delta tool case.
function floatRing(b,m){
  const orange=luggageFinish('Throwing ring',0xff6017,'canvas')
  const band=material('White canvas bands',0xe8e5ce,.79)
  const line=material('Throw line',0xecc88a,.73)
  const pt=(a,r,z)=>[.307+r*Math.cos(a),.748+r*Math.sin(a),1.987+z-.027*Math.sin(a)]
  for(let i=0;i<4;i++){
    const t=i*pi*.5+.74
    for(const [a,end,mat,radius] of [[t-.16,t+.16,band,.034],[t+.16,t+pi*.5-.16,orange,.033]]){
      b.grid(mat,seq(20,a,end),seq(12,0,tau),(u,v)=>pt(u,.14+radius*Math.cos(v),radius*Math.sin(v)))
    }
    const p=seq(16,t,t+pi*.5).map((a,j)=>pt(a,.178+.016*Math.sin(j*pi/16),.006))
    b.line(line,p,.0041,6,19)
    b.rod(m.seals,pt(t,.174,0),pt(t,.183,.007),.008)
  }
  for(const s of [-1,1])b.rod(m.rubber,[.307+s*.113,.573,1.979],[.307+s*.086,.615,2.026],.005)
}

// One continuous coil. The turns differ slightly in lay and tension.
// The two sets of lighter cord pass all the way under the bundle.
function climbingRope(b,rescue){
  const weave=texture(512,64,(c,w,h)=>{
    c.fillStyle='#efe5d2'
    c.fillRect(0,0,w,h)
    for(let i=0;i<8;i++){
      const direction=i%2?1:-1
      for(let j=-1;j<33;j++){
        c.fillStyle=(j+direction*i+64)%8===0?'#384458':j%2?'#fffbef':'#c6af96'
        c.beginPath()
        const x=j*16,y=i*8
        c.moveTo(x,y)
        c.lineTo(x+13,y)
        c.lineTo(x+13+direction*9,y+8)
        c.lineTo(x+direction*9,y+8)
        c.fill()
      }
    }
  })
  weave.wrapS=T.RepeatWrapping
  weave.repeat.x=22
  const rope=material('Plaited cord',rescue?0xffba39:0xd9bf94,.775,.015,{map:weave,bumpMap:weave,bumpScale:.0005})
  const points=seq(34*8,0,tau*8).map(a=>{
    const turn=a/tau
    return [.109+.008*Math.cos(turn)+(.211+.007*Math.cos(turn*.95))*Math.cos(a),
      deck+.014+turn*.015+.002*Math.cos(a*2.7+turn*.16),1.966+(.073+.003*Math.cos(turn*1.72))*Math.sin(a)]
  })
  b.line(rope,points,.0082,8,46*8)
  const twine=material('Coil ties',0xd3c6a9,.84)
  const flat=x=>Math.sign(x)*Math.abs(x)**.445
  for(const s of [-1,1]){
    const tie=seq(24*3,0,tau*3).map(a=>[
      .109+s*(.102+.007*Math.sin(a))+.0065*(a/tau-1.5),
      deck+.073+.069*flat(Math.sin(a)),1.966+.078*flat(Math.cos(a))])
    b.line(twine,tie,.0034,6,96)
  }
}

function pack(b,m,e){
  if(e.id==='mandarin')return false
  if(e.id==='posta'){parcels(b);return false}
  if(e.id==='visiniu'){suitcase(b,m,luggageFinish('Oxblood case',0x873d26,'leather'),-.067,1.694);return false}
  const rescue=e.id==='salvamont',woods=e.id==='carpati'
  if(rescue||woods){
    const c=luggageFinish('Field equipment',rescue?0xe34f17:0x405e3c)
    chest(b,m,c,-.247,1.662,rescue?'SALVAMONT':'CARPAȚI',rescue?'BRAȘOV   /   04':'ECHIPAJ 31')
    chest(b,m,luggageFinish('Stores',rescue?0xe3debd:0xc2af82),.213,1.564,rescue?'PRIM AJUTOR':'ECHIPAMENT','ROMÂNIA')
    climbingRope(b,rescue)
    return false
  }
  const yellow=e.id==='fulger',delta=e.id==='delta'
  const finish=luggageFinish('Toolbox enamel',yellow?0xf9af0c:delta?0x1767ad:0xc72815)
  chest(b,m,finish,.314,1.687,yellow?'FULGER':delta?'DELTA':'DACIA',yellow?'ECHIPAJ 9':delta?'TULCEA':'ASISTENȚĂ TEHNICĂ')
  if(yellow)tyrePump(b,m,finish)
  if(delta)floatRing(b,m)
  const belt=material('Spare retaining belt',0x28251c,.77,.07)
  for(const a of [-1,1]){
    const track=[[-.449,.575],[-.249,.724],[-.18,.754],[.174,.754],[.243,.722],[.346,.576]]
    b.grid(belt,track,1,([dx,y],v)=>[-.158+.7*dx+.036*(v-.5),y,1.628+a*.772*dx])
  }
  b.box(m.steel,[-.158,.766,1.628],[.076,.018,.08],.006)
  b.cyl(m.trim,[-.158,.782,1.628],.017,.022,'y',6)
  return true
}
