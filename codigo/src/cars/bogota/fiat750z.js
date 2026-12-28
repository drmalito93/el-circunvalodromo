import * as T from 'three'
import {group,mesh,block,batch,tube,surface,canvasMap} from '../dacia1300/cabParts.js'
import {headLining} from './cabins.js'
import {common,column} from './interior.js'
import {finishes,weave,pad,beam,knob,seat,pedals,belt,visors,handbrake,gaiter} from './upholstery.js'

// Cabin of the Fiat 750Z after photos of two Zastavas: painted metal dash
// over a vinyl shelf, brown vinyl with pale stitching and one clock, whose
// warnings are in Serbo-Croatian. Metres, in the car's frame.
const WHEEL=[-.31,.83,-.27],CLOCK=[-.31,.824,-.553],TILT=-.16,SWEEP=2/3,vinyl='#3b2723',thread='#b9a48c'

// Even stitches along a line of points.
function stitch(c,points,width=3){
  c.strokeStyle=thread;c.lineWidth=width;c.setLineDash([width*3.4,width*2]);c.lineJoin='round'
  c.beginPath();points.forEach(p=>c.lineTo(...p));c.stroke()
}
function leather(c,w,h){
  c.fillStyle=vinyl;c.fillRect(0,0,w,h)
  let seed=5
  const chance=()=>(seed=seed*16807%2147483647)/2147483647
  for(let i=0;i<w*h/60;i++){
    c.fillStyle=chance()>.5?'rgba(255,235,220,.035)':'rgba(0,0,0,.08)'
    c.fillRect(chance()*w,chance()*h,2,2)
  }
}
const drawn=(w,h,draw)=>typeof document==='undefined'?null:canvasMap(w,h,draw)
// Cushions repeat this every 20 cm: a seam each 5 cm, with its stitches.
function pleats(){
  const map=drawn(256,256,(c,w,h)=>{
    leather(c,w,h)
    for(let i=0;i<4;i++){
      c.fillStyle='rgba(0,0,0,.3)';c.fillRect(i*w/4-2,0,4,h)
      stitch(c,[[i*w/4+5,0],[i*w/4+5,h]],2.4)
    }
  })
  if(map)map.wrapS=map.wrapT=T.RepeatWrapping
  return map
}
// The front of the card is on the left.
function cardFace(){
  return drawn(1024,576,(c,w,h)=>{
    leather(c,w,h)
    stitch(c,[[14,14],[w-14,14],[w-14,h-14],[14,h-14],[14,14]],4)
    for(const d of [0,26])stitch(c,[[30,h*.60-d],[w*.52,h*.44-d],[w*.86,h*.40-d],[w-60+d,h*.46],[w-60+d,h*.62]],4)
    stitch(c,[[w*.06,h*.90],[w*.06,h*.72],[w*.46,h*.60],[w*.46,h*.90],[w*.06,h*.90]],4)
  })
}

// The housing of the clock, after a photo of the original: an arch with a flat
// foot. All in radii of the speedometer, from its own centre.
const RADIUS=.056,MIDDLE=.39,LAMP=[1.04,.80,.145],FLAT=-.56
export const fiat750zClock={width:3.84*RADIUS,height:2.24*RADIUS,dial:[0,-MIDDLE*RADIUS,RADIUS]}
const scaled=points=>points.map(([x,y])=>new T.Vector2(x*RADIUS,(y-MIDDLE)*RADIUS))
function arch(){
  const half=[[.55,1.41],[1.12,1.16],[1.59,.73],[1.83,.26],[1.87,-.12],[1.80,-.44],[1.58,-.65],[1.15,-.70]]
  const ring=[[0,1.48],...half,[0,-.70],...half.toReversed().map(([x,y])=>[-x,y])]
  return new T.CatmullRomCurve3(ring.map(([x,y])=>new T.Vector3(x,y,0)),true).getPoints(120).slice(0,-1).map(p=>[p.x,p.y])
}
export const fiat750zFace=()=>new T.Shape(scaled(arch()))
// A circle cut flat at the foot.
function dialEdge(r){
  const from=Math.asin(FLAT/r)
  return Array.from({length:65},(_,i)=>from+(Math.PI-2*from)*i/64).map(a=>[r*Math.cos(a),r*Math.sin(a)])
}
// A window between two arcs about the clock, level at the top and the foot.
function sideWindow(s){
  const arc=r=>Array.from({length:13},(_,i)=>-.41+.88*i/12).map(y=>[s*Math.sqrt(r*r-y*y),y])
  return [...arc(1.64),...arc(1.17).reverse()]
}
function housing(o,m){
  const c=group(o,...CLOCK,TILT),shape=fiat750zFace(),deep=.074
  const circle=(x,y,r)=>Array.from({length:28},(_,i)=>[x+r*Math.cos(i*Math.PI/14),y+r*Math.sin(i*Math.PI/14)])
  for(const hole of [dialEdge(1.07),sideWindow(-1),sideWindow(1),circle(-LAMP[0],LAMP[1],LAMP[2]),circle(...LAMP)])shape.holes.push(new T.Path(scaled(hole)))
  const g=new T.ExtrudeGeometry(shape,{depth:deep,steps:4,bevelEnabled:true,bevelSize:.0016,bevelOffset:-.0016,bevelThickness:.002,bevelSegments:4})
  // It swells a little towards the dash.
  const at=g.attributes.position
  for(let i=0;i<at.count;i++){
    const back=1-Math.min(1,Math.max(0,at.getZ(i)/deep))
    at.setXY(i,at.getX(i)*(1+.07*back),at.getY(i)*(1+.05*back))
  }
  g.computeVertexNormals()
  mesh(c,g,m.ivory,0,0,.005-deep)
  const rim=scaled(dialEdge(1.055)).map(p=>new T.Vector3(p.x,p.y,.0055))
  mesh(c,new T.TubeGeometry(new T.CatmullRomCurve3(rim,true,'catmullrom',.1),140,.0014,8,true),m.metal)
}

/** Speedometer between VODA (water) and GORIVO (petrol), with the lamps DINAMO and ULJE (oil). */
export function fiat750zDial({width,height}){
  const px=1280/width,R=RADIUS*px
  return canvasMap(1280,Math.round(height*px),(c,w,h)=>{
    c.fillStyle='#0b0c0d';c.fillRect(0,0,w,h)
    c.textAlign='center';c.textBaseline='middle'
    const cx=w/2,cy=h/2+MIDDLE*R,ink='#efece2',red='#d5372f'
    // The clock: black ring with the figures and a pale disc.
    c.save();c.translate(cx,cy)
    const disc=(r,fill)=>{c.fillStyle=fill;c.beginPath();c.arc(0,0,r,0,7);c.fill()}
    const angle=speed=>(speed/60-1)*SWEEP*Math.PI
    disc(R*1.07,'#1b1d20');disc(R*.545,'#e9e7df')
    for(let i=0;i<=24;i++){
      const big=i%4===0
      c.save();c.rotate(angle(i*5));c.fillStyle='#1b1c1e';c.fillRect(-R*(big?.014:.008),-R*.535,R*(big?.028:.016),R*(big?.13:.08));c.restore()
      if(!big)continue
      c.fillStyle=ink;c.font=`bold ${R*.2}px "Arial Narrow", Arial, sans-serif`
      c.fillText(i*5,Math.sin(angle(i*5))*R*.765,-Math.cos(angle(i*5))*R*.765)
    }
    // Red dots for the top of each gear.
    for(const [mark,speed] of [['I',30],['II',50],['III',75]]){
      const x=Math.sin(angle(speed))*R*.40,y=-Math.cos(angle(speed))*R*.40
      c.fillStyle=red;c.beginPath();c.arc(x,y,R*.072,0,7);c.fill()
      c.fillStyle='#fff';c.font=`bold ${R*.09}px Georgia, serif`;c.fillText(mark,x,y+1)
    }
    c.fillStyle='#1b1c1e';c.fillRect(-R*.25,-R*.27,R*.5,R*.13)
    c.fillStyle=ink;c.font=`${R*.12}px Arial, sans-serif`
    ;[...'00002'].forEach((n,i)=>c.fillText(n,(i-2)*R*.098,-R*.2))
    c.fillStyle='#3a3b3d';c.font=`${R*.1}px Arial, sans-serif`;c.fillText('km/h',0,R*.33)
    c.restore()
    // A gauge in each side window, with the word down its outer edge.
    const side=(s,word,at,marks)=>{
      const x=cx+s*R*1.30,mid=cy-R*.03,tall=R*.70
      c.fillStyle='#d9d7ce';c.beginPath();c.roundRect(x-R*.1,mid-tall/2,R*.2,tall,R*.03);c.fill()
      c.fillStyle=ink;c.font=`bold ${R*.125}px Arial, sans-serif`
      ;[...word].forEach((l,i)=>c.fillText(l,cx+s*R*1.515,mid+(i-(word.length-1)/2)*R*(word.length>5?.122:.165)))
      c.fillStyle='#1b1c1e'
      const level=t=>mid+tall*(.40-.80*t)
      for(let i=0;i<5;i++){
        const long=R*(i%2?.05:.085)
        c.fillRect(s<0?x+R*.1-long:x-R*.1,level(i/4)-1.5,long,3)
      }
      c.font=`bold ${R*.078}px Arial, sans-serif`
      for(const [text,t] of marks)c.fillText(text,x+s*R*.035,level(t))
      c.fillStyle=red;c.fillRect(x-R*.1,level(at)-R*.013,R*.2,R*.026)
    }
    side(-1,'VODA',.46,[])
    side(1,'GORIVO',.72,[['0',.05],['4/4',.95]])
    for(const [s,word] of [[-1,'DINAMO'],[1,'ULJE']]){
      c.fillStyle='#d9d7ce';c.font=`bold ${R*.062}px Arial, sans-serif`
      c.fillText(word,cx+s*R*LAMP[0],cy-R*(LAMP[1]-.05))
    }
  })
}

// Half width inside the body at the height of the dash.
const wide=y=>y>.86?.525-(y-.86)*1.6:y>.80?.578-(y-.80)*.88:.612-Math.max(0,y-.74)*.57

export function fiat750zCabin(groups,make,entry){
  const m=finishes({...common(),
    dash:{color:0x161617,roughness:.5},vinyl:{color:0x3b2723,roughness:.52},cloth:{color:typeof document==='undefined'?0x3b2723:0xffffff,map:pleats(),roughness:.5},
    card:{color:typeof document==='undefined'?0x3b2723:0xffffff,map:cardFace(),roughness:.55},thread:{color:0xb9a48c,roughness:.8},
    carpet:{color:typeof document==='undefined'?0x161617:0xffffff,map:weave('#161617',[['#262628',500,2]]),roughness:.95},roof:{color:0xc3b69c,roughness:.95},ivory:{color:0xd8d0ba,roughness:.42}})
  const o=group(groups.interior),paint=make('pintura',entry.colour)

  // Dash: one painted panel from the glass down to a rolled lower edge.
  const face=[[-.722,.920],[-.706,.909],[-.672,.898],[-.650,.888],[-.640,.868],[-.634,.82],[-.628,.765],[-.622,.738],[-.632,.728],[-.66,.726]]
  surface(o,paint,28,face.length-1,(u,v,i,j)=>{
    const [z,y]=face[j],x=2*u-1
    // Its back edge follows the bow and the drooping corners of the screen.
    return [x*wide(Math.min(y,.888)),y-(j<3?(.022-.007*j)*x*x:0),z+(j<3?(.10-.034*j)*Math.abs(x)**2.4:0)]
  })
  // The vinyl shelf under it, with a fat rolled lip, and the dark space below.
  beam(o,m.vinyl,[[-.72,.742],[-.63,.742],[-.555,.738,.02],[-.520,.712,.02],[-.525,.668,.02],[-.56,.655],[-.72,.655]],-.612,.612,{bow:.05})
  for(const s of [-1,1])tube(o,m.thread,.0012,[[s*.02,.7435,-.572],[s*.3,.7435,-.574],[s*.58,.7435,-.60]],14,5)
  beam(o,m.black,[[-.70,.66],[-.60,.655],[-.60,.60],[-.86,.56]],-.50,.50)

  housing(o,m)
  // Ashtray on top of the panel and the pair of switches, both in the middle.
  block(o,m.metal,.082,.006,.036,0,.8965,-.658,.002,.3)
  block(o,m.black,.076,.010,.030,0,.8975,-.657,.003,.3)
  block(o,m.black,.072,.036,.012,0,.808,-.628,.004,-.12)
  for(const s of [-1,1])block(o,m.rubber,.028,.022,.010,s*.017,.808,-.621,.003,-.12+s*.18)
  for(let i=0;i<3;i++)knob(o,m.clear,null,-.135,.776+.03*i,-.632,.0075,.010,-.12)
  // Grab handle in front of the passenger.
  tube(o,m.black,.0085,[[.155,.812,-.632],[.175,.812,-.598],[.24,.811,-.590],[.33,.811,-.594],[.395,.811,-.606],[.412,.811,-.645]],30,12)
  for(const x of [.155,.412])mesh(o,new T.CylinderGeometry(.013,.013,.006,20),m.metal,x,.812,x<.2?-.630:-.640,Math.PI/2)
  // Key, to the right of the column.
  mesh(o,new T.CylinderGeometry(.013,.015,.014,20),m.metal,WHEEL[0]+.165,.700,-.516,Math.PI/2)
  block(o,m.metal,.003,.020,.024,WHEEL[0]+.165,.700,-.500,.001)
  block(o,m.black,.004,.026,.018,WHEEL[0]+.165,.700,-.480,.002)
  column(o,m,...WHEEL)

  // Floor between the arches of the front wheels, then out to the sills.
  const mat=m.carpet,front=-.90,step=-.60
  surface(o,mat,8,6,(u,v)=>[-.49+.98*u,.19+.56*v,front+.16*(1-v)**2])
  for(const s of [-1,1]){
    surface(o,mat,6,6,(u,v)=>[s*.49,.19+.55*v,front+(step-front)*u])
    surface(o,mat,6,6,(u,v)=>[s*(.49+.15*u),.19+.55*v,step-.03*u])
    surface(o,mat,6,4,(u,v)=>[s*.655,.18+.10*v,step+1.28*u])
  }
  surface(o,mat,8,10,(u,v)=>[-.655+1.31*u,.20+.055*Math.max(0,(v-.85)/.15),step+1.32*v])
  surface(o,mat,8,2,(u,v)=>[-.49+.98*u,.20+.002*v,front+.16+(step-front-.16)*v])
  pad(o,mat,[.17,.14,1.36],{r:.05,crown:0},0,.24,-.02)
  // Loose mats with a pale edge.
  for(const s of [-1,1]){
    block(o,m.rubber,.34,.006,.46,s*.30,.208,-.40,.002)
    tube(o,m.thread,.0022,[[-.165,-.225],[.165,-.225],[.165,.225],[-.165,.225],[-.165,-.225]].flatMap(([x,z],i,all)=>i?[[s*.30+(x*2+all[i-1][0])/3,.212,-.40+(z*2+all[i-1][1])/3],[s*.30+x,.212,-.40+z]]:[[s*.30+x,.212,-.40+z]]),60,5)
  }
  pedals(o,m,WHEEL[0]+.02,.36,-.68)
  gaiter(o,m,0,.300,-.20,.045,.06)
  handbrake(o,m,0,.335,.20)
  for(const x of [-.022,.022])tube(o,m.metal,.005,[[x,.30,-.02],[x,.35,-.035]],1,8)

  // Seats with narrow pleats, the bench and the shelf behind it.
  for(const s of [-1,1]){
    seat(o,m,{x:s*.292,z:.21,y:.435,wide:.476,back:.53,lean:.24,bolster:.006,channels:6})
    belt(o,m,s,[.60,.525],.26,1.13,.335)
  }
  pad(o,m.vinyl,[.98,.22,.44],{r:.05,crown:.004},0,.39,.80,.10)
  pad(o,m.cloth,[.95,.05,.38],{r:.018,channels:19,crown:.01},0,.500,.80,.10)
  const back=group(o,0,.47,1.01,.30-Math.PI/2)
  pad(back,m.vinyl,[.98,.11,.50],{r:.045,crown:.004},0,0,.25)
  pad(back,m.cloth,[.95,.04,.42],{r:.018,channels:19,crown:.01},0,.05,.26)
  surface(o,m.vinyl,10,4,(u,v)=>{
    const half=.505-.09*v
    return [half*(2*u-1),.918+.006*v,1.13+.235*v-.05*(2*u-1)**2*v]
  })
  // Boxes over the rear wheels.
  for(const s of [-1,1]){
    surface(o,m.carpet,20,3,(u,v)=>{
      const a=Math.PI*(1.08-1.16*u)
      return [s*(.455+.165*v),.268+.315*Math.sin(a),1-.315*Math.cos(a)]
    })
    mesh(o,new T.CircleGeometry(.315,28,-.1,Math.PI+.2),m.carpet,s*.455,.268,1,0,Math.PI/2)
  }

  // Door cards. Above them the metal of the door shows its paint.
  for(const s of [-1,1]){
    const wall=y=>s*(.650-.030*((y-.25)/.5)**2)
    const card=(from,to,low)=>surface(o,m.card,16,8,(u,v)=>{
      const y=low+(.742-low)*v
      return [wall(y),y,from+(to-from)*u]
    })
    card(-.515,.325,.25)
    card(.350,.690,.25)
    for(const [from,to] of [[-.515,.325],[.350,.690]])tube(o,m.vinyl,.008,[[wall(.742)-s*.002,.742,from],[wall(.742)-s*.002,.742,to]],1,8)
    // Winder, catch, pull and pocket.
    const at=(y,out)=>wall(y)-s*out
    mesh(o,new T.CylinderGeometry(.015,.017,.016,20),m.metal,at(.60,.008),.60,-.30,0,0,Math.PI/2)
    tube(o,m.black,.0055,[[at(.60,.018),.60,-.30],[at(.62,.024),.635,-.275],[at(.65,.026),.665,-.262]],8,8)
    mesh(o,new T.SphereGeometry(.011,14,10),m.black,at(.665,.034),.668,-.261)
    mesh(o,new T.CylinderGeometry(.014,.016,.012,20),m.metal,at(.52,.006),.52,-.10,0,0,Math.PI/2)
    tube(o,m.black,.0055,[[at(.52,.016),.52,-.10],[at(.49,.022),.485,-.085],[at(.45,.02),.45,-.08]],8,8)
    tube(o,m.metal,.006,[[at(.755,0),.765,-.455],[at(.755,.020),.762,-.435],[at(.755,.022),.760,-.365],[at(.755,0),.765,-.345]],18,8)
    pad(o,m.vinyl,[.026,.13,.30],{r:.012,crown:0},at(.36,.012),.36,-.06)
    tube(o,m.thread,.0012,[[at(.36,.0262),.412,-.19],[at(.36,.0262),.412,.07]],1,5)
    mesh(o,new T.CylinderGeometry(.007,.007,.006,16),m.metal,at(.36,.026),.385,-.06,0,0,Math.PI/2)
  }
  visors(o,m,{x:.215,y:1.268,z:-.325,wide:.33,tilt:.35})
  tube(o,m.black,.006,[[0,1.318,-.36],[0,1.27,-.375]],1,8)
  headLining(o,m.roof,.46,[[-.392,1.300],[-.34,1.335],[-.22,1.362],[0,1.376],[.4,1.373],[.6,1.359],[.75,1.329],[.90,1.279],[1.02,1.214]],x=>.34*x*x)
  batch(o)
  for(const part of o.children){
    part.name='interior '+(part.material.name??'')
    part.castShadow=part.receiveShadow=true
  }
}
