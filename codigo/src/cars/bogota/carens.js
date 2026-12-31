import * as T from 'three'
import {group,mesh,block,tube,canvasMap} from '../dacia1300/cabParts.js'
import {common,cloth,column,furnish} from './interior.js'
import {finishes,weave,pad,beam,hood,ventSlats,knob,seat,surface} from './upholstery.js'

// Cabin and clocks of the third Kia Carens as sold in Colombia, after a photo
// of one there: dark dash with a silver band, beige roof and pillars, and three
// rows of seats. The shell comes from tools/carros/modelar/carens.py. Metres in
// the car's own frame, nose at -Z.
const drawn=(w,h,draw)=>typeof document==='undefined'?null:canvasMap(w,h,draw)
const wheel=[-.35,.99,-.44]

/** Rev counter and road speed in two deep round wells, with a red screen between them. */
export function carensDials({width,height,top,dials:[rev,speed]},redline){
  const px=1536/width
  return drawn(1536,Math.round(height*px),(c,w,h)=>{
    const ink='#f1f3f4',angle=t=>(-.75+1.5*t)*Math.PI
    c.fillStyle='#0d0e10';c.fillRect(0,0,w,h)
    c.textAlign='center';c.textBaseline='middle'
    const dial=([x,y,radius],count,small,label,unit,hot,size)=>{
      const R=radius*px
      c.save();c.translate(w/2+x*px,h/2-y*px)
      c.fillStyle='#050607';c.beginPath();c.arc(0,0,R*1.04,0,7);c.fill()
      c.strokeStyle='#5b5e63';c.lineWidth=R*.02;c.beginPath();c.arc(0,0,R*.44,0,7);c.stroke()
      if(hot<1){c.strokeStyle='#d8301c';c.lineWidth=R*.07;c.beginPath();c.arc(0,0,R*.94,angle(hot)-Math.PI/2,angle(1)-Math.PI/2);c.stroke()}
      for(let i=0;i<=count*small;i++){
        const a=angle(i/count/small),big=i%small===0,wide=R*(big?.034:.015)
        c.save();c.rotate(a);c.fillStyle=ink;c.fillRect(-wide/2,-R*.98,wide,R*(big?.14:.08));c.restore()
        if(!big)continue
        c.fillStyle=ink;c.font=`${R*size}px Arial, sans-serif`
        c.fillText(label(i/small),Math.sin(a)*R*.69,-Math.cos(a)*R*.69)
      }
      c.fillStyle='#a4a8ad';c.font=`${R*.12}px Arial, sans-serif`;c.fillText(unit,0,R*.6)
      c.restore()
    }
    dial(rev,8,2,i=>i,'x1000 rpm',redline/8000,.21)
    dial(speed,top/20,2,i=>i*20,'km/h',1,.14)
    c.fillStyle='#160506';c.fillRect(w/2-.021*px,h*.27,.042*px,h*.5)
    c.fillStyle='#ff4a36'
    c.font=`bold ${h*.15}px Arial, sans-serif`;c.fillText('D',w/2,h*.38)
    c.font=`${h*.07}px Arial, sans-serif`;c.fillText('A 214.6 km',w/2,h*.52,.039*px);c.fillText('96 480 km',w/2,h*.61,.039*px)
    // Fuel, as a row of blocks.
    for(let i=0;i<8;i++){c.globalAlpha=i<5?1:.18;c.fillRect(w/2+(-.0165+i*.0042)*px,h*.69,.003*px,h*.04)}
    c.globalAlpha=1
  })
}

// Radio with its screen, seven keys down each side and a knob at each foot.
const radioFace=()=>drawn(1024,620,(c,w,h)=>{
  c.fillStyle='#101113';c.fillRect(0,0,w,h)
  c.fillStyle='#0a1420';c.fillRect(w*.145,h*.09,w*.71,h*.76)
  c.fillStyle='#13263a';c.fillRect(w*.145,h*.09,w*.71,h*.13)
  c.textBaseline='middle';c.textAlign='left'
  c.fillStyle='#d6e6f4';c.font='bold 40px Arial, sans-serif';c.fillText('FM 1',w*.17,h*.157)
  c.textAlign='right';c.fillText('9:07',w*.83,h*.157)
  c.textAlign='center';c.font='bold 118px Arial, sans-serif';c.fillText('99.1',w*.5,h*.42)
  c.font='38px Arial, sans-serif';c.fillText('MHz',w*.5,h*.57)
  ;['88.9','91.9','97.4','99.1','103.9'].forEach((t,i)=>{
    const x=w*(.226+i*.137)
    c.fillStyle=i===3?'#2f7fc4':'#1b3650';c.fillRect(x-w*.062,h*.68,w*.124,h*.13)
    c.fillStyle='#e6f0f8';c.font='34px Arial, sans-serif';c.fillText(t,x,h*.747)
  })
  c.font='bold 25px Arial, sans-serif'
  const left=['FM','AM','MEDIA','PHONE','SEEK','TRACK'],right=['DISP','SETUP','CLOCK','BT','SCAN','MUTE']
  for(const [x,names] of [[.072,left],[.928,right]])names.forEach((t,i)=>{
    c.fillStyle='#1b1c1f';c.fillRect(w*x-w*.056,h*(.09+i*.118),w*.112,h*.098)
    c.fillStyle='#dfe2e5';c.fillText(t,w*x,h*(.14+i*.118),w*.1)
  })
})
const climateFace=()=>drawn(1024,220,(c,w,h)=>{
  c.fillStyle='#111214';c.fillRect(0,0,w,h)
  for(const [n,x] of [.115,.885].entries())for(let k=0;k<11;k++){
    c.save();c.translate(w*x,h*.5);c.rotate((-.72+k*.144)*Math.PI)
    c.fillStyle=n?(k<5?'#4f8fe0':'#e0503a'):'#dfe1e3';c.fillRect(-4,-h*.47,8,h*.09);c.restore()
  }
  c.textAlign='center';c.textBaseline='middle'
  ;[['▲','▲▼','▼','▼✻'],['A/C','AUTO','↻','OFF']].forEach((row,j)=>row.forEach((t,i)=>{
    c.fillStyle='#1d1e21';c.fillRect(w*(.262+i*.122),h*(.12+j*.42),w*.11,h*.33)
    c.fillStyle='#e3e6e9';c.font='bold 34px Arial, sans-serif';c.fillText(t,w*(.317+i*.122),h*(.285+j*.42),w*.1)
  }))
})
const print=(o,name,map,w,h,x,y,z,glow)=>mesh(o,new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({name:'Car trim '+name,map,emissive:0xffffff,emissiveMap:map,emissiveIntensity:glow,roughness:.45}),x,y,z)

// Silver band: broad in the middle, it tapers in a long curve to the vent at
// the passenger's door. Two tall vents hold the radio between them.
function band(o,m){
  const face=group(o,0,.905,-.628,-.22),s=new T.Shape()
  s.moveTo(-.205,.128);s.lineTo(.69,.118);s.quadraticCurveTo(.722,.116,.722,.09);s.lineTo(.722,.045)
  s.quadraticCurveTo(.722,.022,.69,.02);s.bezierCurveTo(.50,.016,.36,-.012,.275,-.098)
  s.bezierCurveTo(.245,-.132,.215,-.142,.18,-.142);s.lineTo(-.17,-.142);s.quadraticCurveTo(-.205,-.142,-.207,-.10);s.closePath()
  mesh(face,new T.ExtrudeGeometry(s,{depth:.07,bevelEnabled:true,bevelSize:.006,bevelThickness:.008,bevelSegments:4,curveSegments:18}),m.silver,0,0,-.078)
  for(const x of [-.163,.163]){
    pad(face,m.chrome,[.076,.142,.006],{r:.0028,crown:0},x,.034,.0005)
    ventSlats(face,m.black,m.black,x,.034,.0075,.062,.128,0,7)
  }
  pad(face,m.black,[.246,.160,.012],{r:.005,crown:0},0,.034,-.001)
  print(face,'radio face',radioFace(),.236,.143,0,.034,.0056,.2)
  for(const s of [-1,1]){
    mesh(face,new T.TorusGeometry(.0105,.0012,8,28),m.chrome,s*.101,-.0225,.006)
    knob(face,m.black,m.metal,s*.101,-.0225,.004,.0095,.012)
  }
  // Slots either side of the hazard switch.
  pad(face,m.black,[.285,.036,.01],{r:.0045,crown:0},0,-.092,-.001)
  for(const s of [-1,1])block(face,m.vinyl,.088,.02,.004,s*.083,-.092,.005,.003)
  block(face,m.black,.055,.026,.005,0,-.092,.0055,.003)
  const triangle=new T.Shape([[-.0085,-.0065],[.0085,-.0065],[0,.0085]].map(p=>new T.Vector2(...p)))
  mesh(face,new T.ShapeGeometry(triangle),m.red,0,-.093,.0085)
  // Vent at the far end, in its bright ring.
  pad(face,m.chrome,[.128,.074,.006],{r:.0028,crown:0},.640,.069,.0005)
  ventSlats(face,m.black,m.black,.640,.069,.0075,.113,.060,0,5)
  // Heater, in its own dark pod under the band.
  pad(face,m.dash,[.40,.112,.10],{r:.04,crown:0},0,-.205,-.045)
  print(face,'heater face',climateFace(),.300,.0645,0,-.200,.0062,.14)
  for(const x of [-.1155,.1155]){
    mesh(face,new T.TorusGeometry(.0235,.002,8,32),m.chrome,x,-.200,.0075)
    knob(face,m.black,m.clear,x,-.200,.0065,.0195,.015)
  }
}

// Console between the seats: tray, automatic lever in its gate, cups and box.
function console_(o,m){
  pad(o,m.dash,[.21,.2,.98],{r:.03,crown:0},0,.55,-.10)
  pad(o,m.vinyl,[.19,.10,.34],{r:.03,crown:.008},0,.69,.20)
  for(const s of [-1,1])tube(o,m.silver,.0095,[[s*.150,.640,-.640],[s*.128,.655,-.575],[s*.110,.658,-.49],[s*.104,.654,-.30],[s*.102,.652,-.02]],26,10)
  pad(o,m.black,[.172,.012,.13],{r:.005,crown:0},0,.655,-.50)
  block(o,m.black,.17,.008,.20,0,.654,-.315,.003)
  block(o,m.chrome,.060,.006,.150,.012,.6585,-.315,.003)
  block(o,m.black,.044,.007,.132,.012,.6595,-.315,.002)
  const map=drawn(64,320,(c,w,h)=>{
    c.fillStyle='#0b0b0c';c.fillRect(0,0,w,h);c.fillStyle='#e4e6e8';c.font='bold 38px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle'
    ;[...'PRND'].forEach((t,i)=>{if(t==='D')c.fillStyle='#ff5a40';c.fillText(t,w/2,h*(.14+i*.24))})
  })
  mesh(o,new T.PlaneGeometry(.022,.112),new T.MeshStandardMaterial({name:'Car trim gate',map,roughness:.6}),-.036,.6588,-.315,-Math.PI/2)
  tube(o,m.chrome,.0085,[[.012,.655,-.315],[.012,.705,-.308],[.012,.735,-.302]],8,14)
  pad(o,m.black,[.046,.074,.054],{r:.02,crown:.002},.012,.766,-.300,-.14)
  block(o,m.metal,.030,.024,.003,.012,.776,-.2735,.001,-.14)
  for(const z of [-.155,-.065]){
    mesh(o,new T.TorusGeometry(.039,.004,10,36),m.silver,0,.655,z,Math.PI/2)
    mesh(o,new T.CylinderGeometry(.037,.034,.004,32),m.black,0,.6545,z)
  }
}

export function carensCabin(groups){
  const m=finishes({...common(),
    dash:{color:0x222326,roughness:.8},vinyl:{color:0x27282b,roughness:.82},panel:{color:0x34353a,roughness:.9},silver:{color:0xa9aba9,roughness:.4,metalness:.45},
    chrome:{color:0xd0d3d6,roughness:.18,metalness:.92},red:{color:0xd2181c,roughness:.35},
    cloth:cloth(weave('#2c2d30',[['#45474c',900,1],['#1d1e20',900,1]]),0x2c2d30),carpet:cloth(weave('#1b1b1d',[['#29292c',500,2]]),0x1b1b1d),roof:{color:0xc6bfae,roughness:.95}})
  const half=.765
  furnish(groups,{half,wheel,belt:1.045,rearRise:.05,front:-1.12,door:[-.92,.09],rear:1.18,lever:[0,.60,-.30],
    seat:{x:.365,z:.05,y:.605,wide:.53,back:.62,lean:.24,bolster:.036,cross:0,rest:true},bench:{y:.625,z:.93,wide:1.34},shelf:[.47,2.0,.22],shelfHalf:.56,post:[.645,1.39,.155],
    visor:{x:.31,y:1.468,z:-.265,wide:.36,tilt:-.18},card:{strip:false,winder:false,insert:m.panel},
    roof:{half:.57,crown:[[-.40,1.488],[-.175,1.530],[.125,1.560],[.525,1.577],[.925,1.578],[1.325,1.562],[1.60,1.530],[1.76,1.500]],drop:x=>.10*x**2+.28*x**4}},m,o=>{
    beam(o,m.dash,[[-1.36,.86],[-1.345,1.050,.02],[-1.08,1.066,.1],[-.76,1.058,.05],[-.672,1.030,.03],[-.690,.985,.02],[-.735,.86,.04],[-.690,.80,.03],[-.70,.68,.04],[-.82,.61,.03],[-.98,.60]],-.765,.765,{bow:.05,ends:false,tuck:[-1.08,-1.36]})
    // Close the way to the engine bay under the screen.
    block(o,m.black,1.2,.24,.01,0,.95,-1.33)
    hood(o,m.dash,{x:wheel[0],y:1.045,z:-.595,width:.315,height:.128,wall:.017,depth:.2,tilt:-.14,rake:.06,round:.55,below:.92})
    band(o,m)
    console_(o,m)
    // Glove box and the knee panel on the other side.
    pad(o,m.vinyl,[.44,.17,.05],{r:.016,crown:.004},.455,.795,-.668,.05)
    block(o,m.black,.08,.026,.008,.455,.862,-.6385,.004,.05)
    pad(o,m.vinyl,[.42,.15,.05],{r:.016,crown:0},-.47,.80,-.675,.05)
    // Vent, lamp switch and buttons beside the driver's door.
    pad(o,m.chrome,[.112,.084,.008],{r:.0035,crown:0},-.655,.985,-.655,-.2)
    ventSlats(o,m.black,m.black,-.655,.985,-.6465,.098,.070,-.2,5)
    for(let i=0;i<3;i++)block(o,m.black,.026,.02,.006,-.690+.034*i,.905,-.668,.003,-.1)
    // Speakers on top of the dash, at the foot of the screen.
    for(const s of [-1,1]){
      mesh(o,new T.CylinderGeometry(.052,.052,.004,32),m.black,s*.52,1.070,-1.02,-.04)
      mesh(o,new T.TorusGeometry(.052,.0025,6,36),m.dash,s*.52,1.0715,-1.02,Math.PI/2)
    }
    // Pale trim on the pillars, and the console of the reading lamps.
    for(const s of [-1,1]){
      const inner=[[.665,1.068,-1.335],[.672,1.190,-1.10],[.650,1.325,-.80],[.612,1.432,-.50],[.590,1.478,-.36]]
      surface(o,m.roof,16,6,(u,v)=>{
        const t=u*4,i=Math.min(3,Math.floor(t)),k=t-i,p=inner[i].map((q,j)=>q+(inner[i+1][j]-q)*k),a=(v-.5)*2.4
        return [s*(p[0]-.012*Math.cos(a)),p[1]-.034*Math.sin(a),p[2]+.030*Math.sin(a)]
      })
      surface(o,m.roof,2,8,(u,v)=>[s*(.742-.125*v**1.3),1.06+.44*v,.072+.06*v+u*(.148-.04*v)])
      surface(o,m.roof,2,8,(u,v)=>[s*(.736-.138*v**1.3),1.09+.42*v,1.05-.062*v+u*(.13-.095*v)])
      // Beside the third row the trim follows the body to the gate.
      const side=z=>.775-.055*((z-1.15)/.45)**2*(z>1.15?1:0)*(z<1.6?1:0)-(z>=1.6?.055+.46*(z-1.6)**1.45:0)
      surface(o,m.panel,18,10,(u,v)=>{const z=1.16+.87*u;return [s*(side(z)-.075*Math.max(0,v-.65)),.40+.74*v,z]})
      pad(o,m.vinyl,[.15,.05,.62],{r:.02,crown:0},s*.665,.80,1.50)
    }
    surface(o,m.panel,12,8,(u,v)=>{const x=-.56+1.12*u;return [x,.42+.68*v,2.085-.05*(x/.56)**2]})
    pad(o,m.roof,[.19,.03,.16],{r:.012,crown:.002},0,1.492,-.27,-.2)
    for(const s of [-1,1])block(o,m.clear,.05,.004,.045,s*.045,1.4775,-.262,.002,-.2)
    // Third row: two seats that fold into the floor.
    for(const s of [-1,1])seat(o,m,{x:s*.265,z:1.57,y:.60,wide:.49,back:.50,lean:.2,bolster:.012,rest:true})
    for(const s of [-1,0,1]){
      pad(o,m.vinyl,[.23,.12,.08],{r:.034,crown:.004},s*.45,1.285,1.345)
      for(const e of [-1,1])tube(o,m.metal,.005,[[s*.45+e*.05,1.17,1.33],[s*.45+e*.05,1.25,1.342]],1,8)
    }
    // Pulls of the four doors.
    for(const s of [-1,1])for(const [from,to] of [[-.80,.02],[.18,1.02]]){
      pad(o,m.silver,[.020,.030,.20],{r:.009,crown:0},s*(half-.075),.875,(from+to)/2+.05)
      block(o,m.chrome,.012,.02,.085,s*(half-.062),.965,from+.14,.004)
    }
    column(o,m,...wheel)
  })
}
