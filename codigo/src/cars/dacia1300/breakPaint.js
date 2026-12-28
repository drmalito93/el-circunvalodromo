// Signwriter's coordinates in mm, anchored to the axle midpoint. Paint
// both sides from the same shapes. Turn type back over on the right so
// the words and numerals always read forwards to an observer.
const white='#fff9e8',ink='#10171c',blue='#083775',gold='#ffbc0c',red='#c61c1a',rust='#ed5617'
const fir='#103f35',ochre='#e6ae45',postal='#123878'
const display='"Archivo Black",Arial,sans-serif',narrow='"Barlow Condensed",Arial,sans-serif'
function brush(c,s=1){
  const block=(paint,x,y,w,h)=>{c.fillStyle=paint;c.fillRect(x,y,w,h)}
  function path(points){
    c.beginPath()
    for(const [x,y,a,b,d,e] of points){
      if(a===undefined)c.lineTo(x,y)
      else if(d===undefined)c.quadraticCurveTo(x,y,a,b)
      else c.bezierCurveTo(x,y,a,b,d,e)
    }
  }
  function poly(paint,...points){path(points);c.closePath();c.fillStyle=paint;c.fill()}
  function stroke(paint,w,...pts){path(pts);c.strokeStyle=paint;c.lineWidth=w;c.stroke()}
  function disc(paint,x,y,r){
    c.fillStyle=paint;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()
  }
  function label(msg,x,y,width,h,paint,style='400',font=display){
    c.save()
    c.translate(x,y)
    c.scale(s,1)
    c.font=style+' '+h+'px '+font
    c.fillStyle=paint;c.textAlign='center';c.textBaseline='middle'
    c.fillText(msg,0,h*.039,width)
    c.restore()
  }
  function roundel(n,x,y,r,rim,inner=white,type=ink){
    disc(rim,x,y,r)
    disc(inner,x,y,r*.944)
    disc(rim,x,y,r*.912)
    disc(inner,x,y,r*.881)
    label(n,x,y,r*1.434,r*1.48,type,'italic 800',narrow)
  }
  return {block,poly,stroke,disc,label,roundel}
}

function peak(c,x,y,k,light,dark){
  c.save();c.translate(x,y);c.scale(k,k)
  const {poly,stroke}=brush(c)
  poly(light,[-100,53],[-31,-25],[-14,-9],[25,-73],[98,53])
  poly(dark,[-50,36],[-25,-9],[-30,16],[-13,4],[22,-48],[63,33],[21,-16],[25,32],[5,11],[-20,36])
  stroke(light,7,[-105,68],[103,68])
  c.restore()
}

function horn(c,x,y,k,paint){
  c.save();c.translate(x,y);c.scale(k,Math.abs(k))
  const {poly,stroke,disc}=brush(c)
  stroke(paint,13,[-104,-42],[-41,-35,-42,52,10,52],[68,52,56,-31,10,-16],
    [-46,2,-14,90,54,18],[80,-8,77,-28,98,-29])
  poly(paint,[-92,-44],[-117,-71],[-134,-11],[-69,-26],[-74,-40])
  stroke(paint,6,[-124,-76],[-143,-7])
  stroke(paint,5,[61,-19],[69,3])
  disc(paint,99,-29,9)
  c.restore()
}

function checker(c,x,y,cols,rows,step,colour,skew=0){
  c.save()
  c.translate(x,y)
  c.transform(1,0,skew,1,0,0)
  c.fillStyle=colour
  for(let j=0;j<rows;j++)for(let i=j%2;i<cols;i+=2)c.fillRect(i*step,j*step,step+.6,step+.6)
  c.restore()
}

function forest(c,x,right,base){
  // Two ranks of firs and an ink-cut crest. The drawing runs over the
  // wheel arches continuously, in the same UV frame as the door reveals.
  const {poly,block}=brush(c)
  let seed=68
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  for(const [size,tint] of [[.76,'#557054'],[1,fir]]){
    const y=base+size*69
    block(tint,x,y,right-x,270)
    for(let i=x;i<right;i+=14+rand()*22){
      const h=size*(47+rand()*122+42*Math.sin(i/161)),w=h*(.12+rand()*.16)
      for(let j=0;j<3;j++){
        const a=w*(.58+j*.21),t=y-h+j*h*.23
        poly(tint,[i-a,t+.55*h],[i,t],[i+a,t+.55*h])
      }
    }
  }
}

export function paintQuarters(c,w,h,s,e){
  c.save()
  c.translate(w*.5,0);c.scale(-s*w/4800,h/1000)
  const {block,disc,poly,stroke,label,roundel}=brush(c,-s)
  const n=e.number
  if(e.id==='pitesti'){
    // Blue works sweep, Romanian ribbon and an enamel-white number disc.
    const sweep=(d,tint)=>poly(tint,[-2270,498+d],[-1090,466+d],[-325,445+d],
      [105,433+d,397,337+d,812,246+d],[1105,181+d,1250,154+d,1500,154+d],[2300,154+d],
      [2300,1050],[-2270,1050])
    sweep(-27,red);sweep(1,gold);sweep(26,blue)
    stroke(white,8,[-2210,593],[-588,552],[240,533,761,297,1218,241],[1391,218,1569,219],[2260,219])
    block(white,-836,610,1675,6)
    label('DACIA',514,481,486,107,white,'italic 800',narrow)
    label('P I T E Ș T I',513,557,334,47,white,'700',narrow)
    roundel(n,-294,382,238,blue)
    block(blue,340,185,69,41);block(gold,409,185,69,41);block(red,478,185,69,41)
    label('RO',595,201,60,46,blue,'700',narrow)
    label('UZINA DE AUTOTURISME',1453,319,475,46,white,'700',narrow)
  }else if(e.id==='salvamont'){
    block(white,-2300,224,4600,248)
    block(white,-2300,491,4600,14)
    block('#781920',-2300,507,4600,16)
    for(let j=0;j<4;j++){
      const x=1265+178*j
      poly(e.colour,[x,223],[x+97,223],[x+175,348],[x+97,473],[x,473],[x+78,348])
    }
    disc(white,-443,347,185);disc(e.colour,-443,347,169)
    peak(c,-443,339,1.22,white,e.colour)
    label('SALVAMONT',358,346,1075,207,e.colour,'italic 800',narrow)
    label('B R A Ș O V',414,571,420,64,white,'700',narrow)
    label('UNITATEA   '+n,-445,571,364,63,white,'700',narrow)
    label(n,-1230,282,135,121,ink,'italic 800',narrow)
  }else if(e.id==='carpati'){
    block(ochre,-2300,209,4600,7);block(ochre,-2300,227,4600,12)
    poly('#d1903a',[-2150,449],[-1580,246],[-1310,370],[-690,310],[530,383],[932,284],
      [1032,346],[1328,78],[1541,265],[1753,140],[2310,472],[2310,860],[-2150,860])
    poly('#f7dc97',[1069,315],[1328,78],[1507,235],[1331,177],[1352,263],[1258,216])
    poly('#778160',[-2190,473],[-832,348],[-225,476],[871,377],[1181,299],[1394,338],[1679,254],[2231,480],[2214,893],[-2232,893])
    forest(c,-2233,2234,396)
    block(fir,178,252,705,229)
    label('CARPAȚI',523,351,557,142,white,'bold','Georgia,serif')
    label('R A L I U L   M O N T A N',510,456,442,41,ochre,'700',narrow)
    roundel(n,-297,375,232,ochre,fir,white)
    block(ochre,-913,599,1800,9);block(ochre,-913,618,1800,3)
  }else if(e.id==='fulger'){
    poly(ink,[-2270,217],[-873,261],[445,394],[722,241],[2156,451],[693,425],[486,586],[-2214,272])
    stroke(red,19,[-2210,310],[497,615],[747,458],[2156,488])
    checker(c,835,65,6,4,91,ink,.53)
    label('FULGER',458,467,368,115,white,'italic 800',narrow)
    poly(white,[-464,135],[11,135],[-100,594],[-575,594])
    poly(ink,[-450,147],[-5,147],[-115,580],[-557,580])
    label(n,-292,347,299,494,white,'italic 800',narrow)
    label('DACIA',1552,295,247,77,ink,'italic 800',narrow)
  }else if(e.id==='delta'){
    const band=(d,tint)=>poly(tint,[-2200,417+d],[285,417+d],[640,417+d,812,147+d,1170,147+d],[2220,147+d],
      [2220,1100],[-2200,1100])
    band(-42,white);band(-24,rust);band(32,white);band(196,'#103d5a');band(216,e.colour)
    label('DELTA',470,269,448,118,white,'italic 800',narrow)
    label('D U N Ă R I I',465,458,326,49,'#072f4e','700',narrow)
    for(const [x,y,a] of [[1217,235,1],[1479,307,.72],[1600,206,.54]]){
      // Three gull silhouettes above the blue fairing line.
      poly('#103d5a',[x-148*a,y-32*a],[x-76*a,y-45*a,x,y],[x+52*a,y-67*a,x+157*a,y-52*a],
        [x+69*a,y-43*a,x,y+34*a],[x-57*a,y-11*a,x-148*a,y-32*a])
    }
    roundel(n,-314,372,222,white,rust,white)
  }else if(e.id==='posta'){
    block(postal,-2262,285,4524,132);block(postal,-2262,259,4524,10);block(postal,-2262,433,4524,10)
    disc(postal,-330,356,211);disc(e.colour,-330,356,194)
    horn(c,-303,362,-s*1.14,postal)
    label('POȘTA ROMÂNĂ',472,343,692,95,white,'700',narrow)
    label('BUCUREȘTI    '+n,488,493,458,51,postal,'700',narrow)
    block(postal,-820,617,1703,7)
  }else if(e.id==='visiniu'){
    block('#e2c788',-2274,266,4516,5)
    block('#bd9c66',-2274,280,4516,2.4)
    label('1300',-1582,215,97,35,'#f1d799','italic 700','Georgia,serif')
  }
  c.restore()
}

function ribbon(c,x,y,height){
  const {block}=brush(c)
  let a=x
  for(const [colour,width] of [[blue,19],[white,11],[blue,117],[gold,59],[red,68],[white,11],[blue,17]]){
    block(colour,a,y,width,height)
    a+=width
  }
}

// Hood and roof share their projection with the cabin paint. The front
// markings face the spectator ahead, roof numbers face the chase camera.
export function paintRoof(c,w,h,e){
  c.save()
  c.translate(w*.5,h*.5);c.scale(w/2000,h/4800)
  const {block,stroke,poly,label,roundel,disc}=brush(c),n=e.number
  if(e.id==='pitesti'){
    ribbon(c,-477,-2477,4954)
    roundel(n,171,707,384,blue)
    c.translate(185,-1433);c.rotate(Math.PI)
    label('DACIA',0,-44,509,156,blue,'italic 800',narrow)
    label('U Z I N A   P I T E Ș T I',0,94,474,57,blue,'700',narrow)
  }else if(e.id==='salvamont'){
    block(white,-1000,-480,2000,2300)
    block(e.colour,-527,-202,1054,1731)
    block(white,-499,-162,998,1661)
    label(n,0,821,728,835,e.colour,'italic 800',narrow)
    c.translate(0,-1460);c.rotate(Math.PI)
    peak(c,0,-94,3.54,white,e.colour)
    label('S A L V A M O N T',0,302,878,113,white,'italic 800',narrow)
  }else if(e.id==='carpati'){
    for(const k of [-1,1]){
      block(ochre,k*467,-2300,k*11,4500);block(ochre,k*491,-2300,k*4,4500)
    }
    c.translate(0,-1463);c.rotate(Math.PI)
    roundel(n,0,0,355,ochre,fir,white)
  }else if(e.id==='fulger'){
    block(ink,-613,-2240,1226,1240)
    checker(c,-523,-1993,3,7,125,e.colour,.1)
    poly(red,[313,-1986],[467,-1986],[223,-1581],[395,-1600],[-7,-1092],[139,-1453],[-13,-1445])
    checker(c,-660,1093,11,3,124,ink,-.1)
    label(n,0,435,769,1163,ink,'italic 800',narrow)
    stroke(red,39,[-428,927],[434,927])
  }else if(e.id==='delta'){
    block(white,-263,-2346,526,4500)
    block(rust,-95,-2346,190,4500)
    for(const j of [-1,1])block(white,j*287,-2346,j*28,4500)
    roundel(n,0,698,437,'#103d5a',white,'#103d5a')
    disc(white,0,-1460,349);disc('#103d5a',0,-1460,320)
    c.translate(0,-1460);c.rotate(Math.PI)
    label('DELTA',0,0,537,206,white,'italic 800',narrow)
  }else if(e.id==='posta'){
    block(postal,-750,-310,1500,2075)
    horn(c,54,784,3.33,e.colour)
    c.translate(0,-1464);c.rotate(Math.PI)
    horn(c,42,8,2.67,postal)
  }
  c.restore()
}

// The rear corners, hatch and plate recess share one stamp. Keep
// decoration in this continuous plane so its margins stay aligned
// until an impact pulls the gate away from its rubber seal.
export function paintTail(c,w,h,e){
  c.save()
  c.translate(w*.5,0);c.scale(w/2000,h/1000)
  const {block,stroke,poly,label}=brush(c)
  if(e.id==='pitesti'){
    block(blue,-1000,180,2000,820)
    block(gold,-1000,154,2000,26);block(red,-1000,127,2000,27)
    block(white,-1000,219,2000,8)
    block(white,264,238,261,40)
    label('P I T E Ș T I',395,256,225,35,blue,'700',narrow)
  }else if(e.id==='salvamont'){
    for(let i=0;i<9;i++){
      const x=-529+123*i
      poly(white,[x,78],[x+66,78],[x+4,191],[x-62,191])
    }
    label('SALVAMONT',353,266,394,65,white,'italic 800',narrow)
  }else if(e.id==='carpati'){
    block(ochre,-1000,209,2000,7);block(ochre,-1000,227,2000,12)
    label('CARPAȚI',392,172,255,41,white,'bold','Georgia,serif')
  }else if(e.id==='fulger'){
    checker(c,119,76,8,3,56,ink,.5)
    stroke(red,13,[-940,257],[970,257])
  }else if(e.id==='delta'){
    block(white,-1000,105,2000,187);block(rust,-1000,123,2000,56)
    block('#103d5a',-940,260,1880,18)
    label('DELTA',377,211,239,58,'#103d5a','italic 800',narrow)
  }else if(e.id==='posta'){
    block(postal,-1000,285,2000,132);block(postal,-1000,259,2000,10);block(postal,-1000,433,2000,10)
    label('POȘTA',385,192,316,72,postal,'700',narrow)
  }else if(e.id==='visiniu'){
    block('#e2c788',-1000,266,2000,5);block('#bd9c66',-1000,280,2000,2.4)
  }
  c.restore()
}
