import {foundry,iron,bright,rubber,galvanised,casting,graphite,alloy,enamel} from '../dacia1300/machining.js'
import {tau} from '../dacia1300/extSurface.js'

// Single cab. The rear differential housing and U-bolts roll with the
// live axle. Its short pinion shaft faces the carrier under the cab floor.
export function liveAxle(track=1.327){
  const reach=track*.5-.6635
  const b=foundry('1304 live axle and final drive')
  const cover=alloy(0x383633,.564,.488)
  b.cyl(graphite,[0,0,0],.047,1.141+2*reach,'x',22)
  b.blob(iron,[0,-.004,0],[.159,.121,.113],null,24)
  b.cyl(cover,[0,0,.026],.122,.016,'z',24)
  b.cyl(cover,[0,0,-.069],.118,.151,'z',24,.072)
  b.cyl(iron,[0,0,-.155],.064,.065,'z',22)
  b.cyl(galvanised,[0,0,-.189],.059,.012,'z',20)
  b.bolt([0,-.123,0],.014,'y',bright,true)
  b.bolt([.027,.023,.109],.01,'z',galvanised,true)
  for(let i=0;i<10;i++){
    const a=tau*i/10
    b.bolt([.109*Math.cos(a),.109*Math.sin(a),.04],.009,'z',bright)
    b.rod(cover,[.108*Math.cos(a),.108*Math.sin(a),-.023],[.051*Math.cos(a),.051*Math.sin(a),-.153],.007)
  }
  for(const s of [-1,1]){
    b.cyl(iron,[.197*s,0,0],.066,.257,'x',17,.051)
    b.cyl(cover,[(.532+reach)*s,0,0],.061,.071,'x')
    b.cyl(galvanised,[(.561+reach)*s,0,0],.066,.009,'x')
    b.box(iron,[s*.452,-.051,0],[.119,.022,.154],.009)
    b.box(galvanised,[s*.452,-.093,0],[.097,.013,.149],.004)
    b.box(graphite,[s*.525,-.048,-.033],[.04,.061,.071],.008)
    for(const dx of [-.037,.037]){
      const x=s*.452+dx
      b.pipe(galvanised,[[x,-.107,-.059],[x,.015,-.056],[x,.049,-.028],[x,.05,.024],[x,.027,.051],[x,-.106,.054]],.005,13,6)
      for(const z of [-.057,.055])b.bolt([x,-.102,z],.009,'y',galvanised,true)
    }
    b.pipe(galvanised,[[.048*s,.041,-.084],[.211*s,.048,-.044],[.412*s,.041,-.059],[(.54+reach)*s,.052,-.026],[(.55+reach)*s,.009,.057]],.003)
  }
  return b.finish(.88)
}

// Local +Y runs from the axle to one of the spring eyes. Stacking the
// leaves in halves keeps both eyes pinned as one rear wheel rises.
export function springPack(sign){
  const b=foundry(sign>0?'Rear leaf pack and shackle':'Forward leaf pack')
  for(let i=0;i<5;i++){
    const f=1-i*.171
    const h=t=>sign*(.01*i+.047*t*(1-t))
    const face=(x,t,d=0)=>[x*.033,t,h(t)+sign*d]
    for(const y of [0,.008])b.grid(i%2?iron:graphite,1,16,(u,v)=>face(2*u-1,v*f,y))
    for(const s of [-1,1])b.grid(i%2?iron:graphite,1,16,(u,v)=>face(s,v*f,u*.008))
    b.grid(graphite,1,1,(u,v)=>face(2*u-1,f,v*.008))
  }
  for(const t of [.38,.759])b.box(galvanised,[0,t,sign*.016],[.074,.042,.053],.005)
  b.cyl(iron,[0,1,0],.031,.076,'x',15)
  b.cyl(rubber,[0,1,0],.022,.083,'x',13)
  for(const s of [-1,1])b.bolt([s*.048,1,0],.013,'x',bright,true)
  return b.finish(.87)
}

// The two cardan shafts each have fork ends and their own sliding joint.
export function propShaft(name){
  const b=foundry(name)
  b.cyl(graphite,[0,.5,0],.0315,.805,'y',17)
  b.cyl(iron,[0,.182,0],.035,.172,'y',17)
  b.ring(bright,[0,.266,0],.035,.002)
  for(const i of [0,1]){
    const s=i?-1:1
    b.cyl(iron,[0,i+s*.011,0],.054,.022,'y',18)
    b.cyl(casting,[0,i+s*.089,0],.038,.052,'y',13)
    b.cyl(galvanised,[0,i+s*.063,0],.018,.091,'x',10)
    b.cyl(galvanised,[0,i+s*.063,0],.016,.088,'z',10)
    for(const d of [-1,1]){
      b.box(iron,[.034*d,i+s*.044,0],[.018,.069,.043],.007)
      b.box(iron,[0,i+s*.083,.032*d],[.041,.051,.016],.006)
      for(const q of [-1,1])b.bolt([.029*d,i+s*.023,.028*q],.007)
    }
  }
  return b.finish(.894)
}

export function swingArm(){
  const b=foundry('1100 swing axle tube')
  b.cyl(iron,[0,.5,0],.031,.941,'y',16,.051)
  b.cyl(casting,[0,.091,0],.052,.122,'y',16,.063)
  for(let i=0;i<6;i++)b.cyl(rubber,[0,.119+i*.034,0],.068-i*.0038,.031,'y',14,.061-i*.0038)
  for(const y of [.104,.316,.925])b.cyl(bright,[0,y,0],y<.12?.065:.048,.014,'y',16)
  b.cyl(graphite,[0,.897,0],.048,.182,'y',17,.045)
  b.box(iron,[0,.782,0],[.112,.156,.064],.017)
  b.ring(galvanised,[0,.97,0],.049,.005)
  return b.finish(.84)
}
export function rearDisc(){
  const b=foundry('1100 rear disc and parking brake')
  b.cyl(casting,[-.061,0,0],.113,.012,'x',29)
  b.cyl(iron,[-.067,0,0],.051,.042,'x',19)
  for(const r of [.109,.088,.082])b.ring(bright,[-.068,0,0],r,.0015,'x',29)
  b.box(graphite,[-.075,.018,-.088],[.079,.12,.064],.019,[.23,0,0])
  b.cyl(iron,[-.111,.02,-.087],.029,.026,'x',14)
  b.rod(enamel,[-.122,-.011,-.081],[-.118,-.065,-.112],.009)
  b.bolt([-.131,.022,-.091],.008,'x',bright,true)
  return b.finish(.917)
}
