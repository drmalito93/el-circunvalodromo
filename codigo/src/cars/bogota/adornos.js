import * as T from 'three'
import {DecalGeometry} from 'three/addons/geometries/DecalGeometry.js'
import {group,mesh,block,batch,tube,canvasMap,seeded} from '../dacia1300/cabParts.js'
import {dangle} from './dice.js'
import {plushDice,rosary} from './busetaCharms.js'

// What the owners added to their cars: a pine air freshener under the mirror, a
// hula dancer or a nodding dog on the dash, and a name in script across the
// windscreen of the tow truck. Each car says in `trinkets` of fittings.js what
// it carries, and where.

const pine=[[0,1],[.13,.80],[.075,.80],[.24,.58],[.15,.58],[.35,.34],[.23,.34],[.46,.10],[.09,.10],[.09,0]]
/** A flat card on a string. It swings, and slowly turns to show both faces. */
function freshener(parent,{at,size=1}){
  const wide=.082,tall=.118,drop=.055
  const hung=group(parent,...at),card=group(hung,0,-drop-tall,0)
  hung.name='pino'
  hung.scale.setScalar(size)
  const shape=new T.Shape([...pine,...pine.slice(1).reverse().map(([x,y])=>[-x,y])].map(([x,y])=>new T.Vector2(x*wide,y*tall)))
  const g=new T.ExtrudeGeometry(shape,{depth:.002,bevelEnabled:false}).translate(0,0,-.001)
  const p=g.attributes.position,uv=g.attributes.uv
  // The printing reads the right way on either face.
  for(let i=0;i<uv.count;i++)uv.setXY(i,.5+(p.getZ(i)<0?-1:1)*p.getX(i)/wide,p.getY(i)/tall)
  const map=typeof document==='undefined'?null:canvasMap(512,736,(c,w,h)=>{
    const green=c.createLinearGradient(0,0,0,h)
    green.addColorStop(0,'#1f9a4c');green.addColorStop(1,'#0b6a32')
    c.fillStyle=green;c.fillRect(0,0,w,h)
    // Needles, then a white band with the scent.
    const random=seeded(7)
    c.lineWidth=3
    for(let i=0;i<900;i++){
      const x=random()*w,y=random()*h,s=x<w/2?-1:1
      c.strokeStyle=i%2?'rgba(160,230,150,.28)':'rgba(0,50,22,.34)'
      c.beginPath();c.moveTo(x,y);c.lineTo(x+s*9,y+22);c.stroke()
    }
    c.fillStyle='#f6f4e6';c.beginPath();c.roundRect(w*.17,h*.665,w*.66,h*.15,26);c.fill()
    c.fillStyle='#0b6a32';c.textAlign='center';c.textBaseline='middle'
    c.font='italic 900 84px Georgia,"Liberation Serif",serif'
    c.fillText('Pino',w/2,h*.742)
  })
  mesh(card,g,new T.MeshStandardMaterial({name:'Air freshener',color:map?0xffffff:0x14803e,map,roughness:.85}))
  const string=new T.MeshStandardMaterial({name:'Air freshener string',color:0xf1ead2,roughness:.9})
  tube(hung,string,.0009,[[0,.012,0],[.002,-drop*.5,0],[0,-drop-.002,0]],8,6)
  mesh(card,new T.TorusGeometry(.0035,.0009,6,16),string,0,tall+.001,0)
  for(const o of [hung.children[1],...card.children])o.castShadow=true
  const swing=dangle(hung,.16)
  return (view,time)=>{
    swing({...view,time})
    card.rotation.y=-.12+.5*Math.sin(time*.63)+.22*Math.sin(time*1.7)
  }
}

const skin={color:0xa8663c,roughness:.55}
/** The spring under her feet answers to the road, and her hips never stop. */
function dancer(parent,{at:place,size=1,turn=-.42}){
  const paint=(name,at)=>new T.MeshStandardMaterial({name:'Hula '+name,...at})
  const m={
    skin:paint('skin',skin),hair:paint('hair',{color:0x17100d,roughness:.38}),straw:paint('skirt',{color:0xd9b34f,roughness:.8,side:T.DoubleSide}),
    leaf:paint('leaves',{color:0x4f8f35,roughness:.75,side:T.DoubleSide}),top:paint('top',{color:0xd62c4a,roughness:.6}),
    flower:paint('flower',{color:0xff4f86,roughness:.6}),white:paint('white',{color:0xfff3dc,roughness:.6}),gold:paint('heart',{color:0xffc52e,roughness:.6}),
    base:paint('base',{color:0x2a7f9c,roughness:.35}),sand:paint('sand',{color:0xe4cf9c,roughness:.95}),steel:paint('spring',{color:0xc4c7ca,roughness:.25,metalness:.9})
  }
  // Built in centimetres.
  const o=group(parent,...place)
  o.name='bailarina'
  o.scale.setScalar(.0138*size)
  o.rotation.y=turn
  const lathe=(to,mat,points,x=0,y=0,z=0,flat=1)=>{
    const part=mesh(to,new T.LatheGeometry(new T.SplineCurve(points.map(([r,h])=>new T.Vector2(r,h))).getPoints(points.length*5),28),mat,x,y,z)
    part.scale.z=flat
    return part
  }
  const ball=(to,mat,r,x,y,z,sx=1,sy=1,sz=1)=>{
    const part=mesh(to,new T.SphereGeometry(r,20,14),mat,x,y,z)
    part.scale.set(sx,sy,sz)
    return part
  }
  const bloom=(to,mat,r,x,y,z,rx=0,ry=0)=>{
    const f=group(to,x,y,z,rx,ry)
    for(let i=0;i<5;i++)ball(f,mat,r*.55,Math.cos(i*1.2566)*r*.6,Math.sin(i*1.2566)*r*.6,0,1,1,.4)
    ball(f,m.gold,r*.28,0,0,r*.2)
  }
  const stand=group(o)
  mesh(stand,new T.CylinderGeometry(3,3.3,.7,40),m.base,0,.35,0)
  mesh(stand,new T.CylinderGeometry(2.75,2.95,.22,40),m.sand,0,.78,0)
  const coil=[]
  for(let i=0;i<=60;i++)coil.push([Math.cos(i*.52)*.5,.85+i*.0155,Math.sin(i*.52)*.5])
  tube(stand,m.steel,.075,coil,180,6)
  batch(stand)
  // Everything above the spring leans on it.
  const body=group(o,0,1.75,0),legs=group(body)
  for(const s of [-1,1]){
    lathe(legs,m.skin,[[0,.1],[.24,.2],[.3,.8],[.46,2],[.36,3.1],[.5,3.7],[.66,5.2],[.72,6.4]],s*.66,0,s*.1)
    ball(legs,m.skin,.42,s*.72,.16,.38+s*.1,.75,.5,1.5)
  }
  batch(legs)
  const hips=group(body,0,6.2,0),seat=group(hips)
  lathe(seat,m.skin,[[0,-.6],[1.35,-.45],[1.5,.25],[1.14,1.05],[.98,1.7],[0,2]],0,0,0,.78)
  const belt=mesh(seat,new T.TorusGeometry(1.42,.2,10,36),m.leaf,0,.62,0,Math.PI/2)
  belt.scale.set(1,.82,1)
  for(let i=0;i<9;i++){
    const a=i/9*2*Math.PI
    ball(seat,i%2?m.flower:m.white,.27,Math.sin(a)*1.52,.62,Math.cos(a)*1.25)
  }
  batch(seat)
  // Two layers of grass, each a ring of narrow blades that flare to the hem.
  const random=seeded(23)
  const grass=(mat,n,long,flare)=>{
    const at=[],faces=[]
    for(let i=0;i<n;i++){
      const a=(i+random()*.6)/n*2*Math.PI,half=Math.PI/n*1.25,end=long*(.9+.16*random()),out=flare*(.93+.14*random()),k=at.length/3
      for(const [t,w] of [[0,1],[.35,1],[.75,.85],[1,.25]]){
        const r=1.38+(out-1.38)*t**.75
        for(const s of [-1,1])at.push(Math.sin(a+s*half*w)*r,.55-end*t,Math.cos(a+s*half*w)*r*.86)
      }
      for(let j=0;j<3;j++)faces.push(k+2*j,k+2*j+2,k+2*j+1,k+2*j+1,k+2*j+2,k+2*j+3)
    }
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(at,3))
    g.setIndex(faces)
    const flat=g.toNonIndexed()
    flat.computeVertexNormals()
    return mesh(group(hips),flat,mat).parent
  }
  const skirts=[grass(m.straw,46,4.7,2.75),grass(m.straw,40,4.3,2.95),grass(m.leaf,22,1.5,2.05)]
  const chest=group(body,0,7.9,0),trunk=group(chest)
  lathe(trunk,m.skin,[[0,-.5],[1,-.3],[.98,.4],[1.2,1.6],[1.32,2.4],[1.1,3.1],[.46,3.5],[.4,4.1],[0,4.3]],0,0,0,.68)
  // A plain bandeau, and a garland of flowers over it.
  lathe(trunk,m.top,[[1.12,1.12],[1.3,1.3],[1.42,1.9],[1.38,2.35],[1.25,2.5]],0,0,.03,.8)
  for(let i=0;i<16;i++){
    const a=i/16*2*Math.PI,front=Math.max(0,Math.cos(a))
    ball(trunk,[m.flower,m.white,m.gold][i%3],.3,Math.sin(a)*(.95+.1*front),3.25-1.35*front**1.5,Math.cos(a)*(.62+.55*front))
  }
  batch(trunk)
  const head=group(chest,0,4.2,0),face=group(head)
  ball(face,m.skin,1.12,0,1.05,.05,.86,1.08,.92)
  ball(face,m.hair,1.24,0,1.28,-.2,.93,1.0,.93)
  lathe(face,m.hair,[[.55,1.5],[1.05,.9],[1.12,-.4],[1.05,-2],[.8,-3.3],[.2,-3.9]],0,0,-.62,.5)
  for(const s of [-1,1]){
    ball(face,m.white,.17,s*.36,1.12,1.0,1.15,.7,.4)
    ball(face,m.hair,.1,s*.36,1.12,1.06,1,1,.5)
    tube(face,m.hair,.035,[[s*.2,1.38,1.04],[s*.38,1.44,1.02],[s*.56,1.36,.92]],6,5)
    ball(face,m.skin,.13,s*.93,1.0,.05,.5,1.3,1)
  }
  ball(face,m.skin,.12,0,.88,1.08,.8,1.1,1)
  tube(face,m.top,.075,[[-.27,.62,.97],[0,.51,1.02],[.27,.62,.97]],8,6)
  bloom(face,m.flower,.62,.98,1.72,.42,-.1,.95)
  batch(face)
  const arms=[-1,1].map(s=>{
    const upper=group(chest,s*1.22,2.85,0),lower=group(upper,s*2.35,0,0)
    const limb=(to,long,a,b)=>mesh(to,new T.CylinderGeometry(b,a,long,14),m.skin,s*long/2,0,0,0,0,-s*Math.PI/2)
    ball(upper,m.skin,.37,0,0,0)
    limb(upper,2.35,.34,.27)
    ball(lower,m.skin,.27,0,0,0)
    limb(lower,2.1,.27,.18)
    const cuff=mesh(lower,new T.TorusGeometry(.26,.1,8,18),m.flower,s*1.9,0,0,0,Math.PI/2)
    const hand=group(lower,s*2.1,0,0)
    ball(hand,m.skin,.27,s*.3,0,0,1.5,.45,.8)
    for(let i=-1;i<2;i++)ball(hand,m.skin,.09,s*.8,.02,i*.13,2.6,.9,.9)
    batch(hand)
    cuff.castShadow=true
    return {s,upper,lower,hand}
  })
  o.traverse(part=>{if(part.isMesh)part.castShadow=part.receiveShadow=true})

  // Her spring: a slow, light bounce sideways and fore and aft.
  const at=[0,0],speed=[0,0]
  let last=null
  return ({lateral=0,forward=0,roll=0,pitch=0,heave=0},time)=>{
    let left=last===null?0:time-last
    last=time
    if(left<0||left>.25){at.fill(0);speed.fill(0);left=0}
    const push=[T.MathUtils.clamp(lateral/9.81,-1,1)*.30+roll,-T.MathUtils.clamp(forward/9.81,-1,1)*.34+pitch]
    while(left>1e-6){
      const dt=Math.min(left,1/120)
      left-=dt
      for(const i of [0,1]){
        speed[i]+=(260*(push[i]-at[i])-4.2*speed[i])*dt
        at[i]=T.MathUtils.clamp(at[i]+speed[i]*dt,-.38,.38)
      }
    }
    // Two sways a beat and a half, with a wider step every other bar.
    const beat=time*5.6,sway=Math.sin(beat),lag=Math.sin(beat-.75),wide=.8+.2*Math.sin(beat/4)
    // The stand is turned towards the driver; the push comes in car axes.
    const c=Math.cos(o.rotation.y),n=Math.sin(o.rotation.y)
    const side=at[0],back=at[1]
    body.rotation.set(back*c+side*n,0,side*c-back*n)
    body.position.y=1.75-.09*Math.abs(sway)-T.MathUtils.clamp(heave*4,-.3,.3)
    legs.rotation.set(0,.10*sway,-.05*sway*wide)
    hips.position.x=.52*sway*wide
    hips.rotation.set(.05*Math.cos(beat*2),.30*Math.cos(beat)*wide,.20*sway*wide)
    skirts.forEach((part,i)=>part.rotation.set(-back*.5,.16*Math.cos(beat-.9-i*.2),(lag-sway)*.17*wide-side*.5))
    chest.position.x=.30*sway*wide
    chest.rotation.set(0,-.14*Math.cos(beat),-.10*sway*wide)
    head.rotation.set(.04*Math.sin(beat*.5),.22*Math.sin(beat*.5),.09*lag)
    for(const {s,upper,lower,hand} of arms){
      const wave=Math.sin(beat*.5+s*.55),after=Math.sin(beat*.5+s*.55-.8)
      upper.rotation.set(0,-s*.35,s*(.02+.26*wave))
      lower.rotation.set(0,-s*.30,s*(.30+.30*after))
      hand.rotation.z=s*(-.25+.5*Math.sin(beat*.5+s*.55-1.5))
    }
  }
}

// "La Consentida" in Great Vibes, drawn as outlines: 1000 units to the em.
// Copyright 2010 The Great Vibes Pro Project Authors, SIL Open Font License.
const script='M799 311Q789 311 786 308Q783 304 783 300Q801 297 818 274Q835 250 835 219Q835 170 803 124Q771 79 713 41Q655 3 578 -24Q500 -52 408 -65Q374 -17 332 24Q289 64 238 88Q186 113 126 113Q63 113 30 84Q-3 55 -3 17Q-3 -18 26 -54Q54 -89 112 -112Q171 -136 261 -136Q330 -136 401 -124Q426 -168 446 -212Q466 -256 481 -295Q382 -299 325 -326Q268 -352 244 -392Q220 -432 220 -474Q220 -527 252 -574Q284 -622 339 -652Q394 -682 462 -682Q470 -682 472 -676Q474 -670 474 -666Q436 -666 400 -649Q365 -632 337 -604Q309 -575 292 -540Q276 -505 276 -468Q276 -432 295 -398Q314 -363 360 -340Q406 -317 489 -315Q498 -338 504 -358Q511 -377 516 -391Q540 -463 568 -534Q595 -605 630 -663Q666 -721 715 -756Q764 -791 832 -791Q876 -791 900 -766Q925 -741 925 -697Q925 -654 905 -602Q885 -551 849 -500Q813 -449 764 -405Q715 -361 657 -332Q599 -303 535 -296Q520 -264 497 -216Q474 -167 442 -116Q529 -96 606 -62Q684 -28 744 16Q803 59 837 108Q871 158 871 207Q871 251 849 281Q827 311 799 311ZM832 -740Q789 -740 751 -702Q713 -665 678 -604Q644 -542 611 -467Q578 -392 545 -318Q604 -326 655 -354Q706 -382 748 -422Q790 -463 820 -509Q850 -555 866 -600Q882 -644 882 -679Q882 -707 870 -724Q858 -740 832 -740ZM22 31Q22 56 49 74Q76 93 126 93Q200 93 260 46Q320 -2 367 -70Q314 -75 261 -75Q179 -75 126 -58Q73 -42 48 -18Q22 7 22 31ZM992 3Q969 3 952 -10Q934 -23 934 -63Q934 -80 936 -95Q939 -110 943 -127Q934 -112 918 -90Q902 -68 882 -47Q863 -26 842 -12Q822 2 804 2Q778 2 762 -22Q746 -45 746 -83Q746 -124 765 -171Q784 -218 817 -261Q850 -304 893 -331Q936 -358 983 -358Q1006 -358 1027 -350Q1048 -343 1064 -326Q1071 -319 1071 -310Q1071 -304 1066 -300Q1061 -296 1053 -298Q1042 -333 1006 -333Q989 -333 967 -322Q940 -308 910 -278Q879 -247 852 -208Q826 -170 809 -131Q792 -92 792 -60Q792 -27 817 -27Q839 -27 862 -48Q886 -69 908 -100Q929 -132 947 -163Q965 -194 975 -213Q990 -240 1003 -258Q1016 -276 1040 -276Q1051 -276 1062 -273Q1073 -270 1085 -272Q1055 -242 1032 -201Q1010 -160 998 -120Q986 -81 986 -54Q986 -24 1006 -24Q1022 -24 1040 -42Q1059 -60 1076 -88Q1094 -115 1109 -144Q1124 -172 1133 -193Q1138 -193 1142 -192Q1145 -191 1145 -184Q1144 -180 1142 -176Q1139 -171 1134 -160Q1126 -144 1112 -117Q1098 -90 1079 -62Q1060 -35 1038 -16Q1016 3 992 3ZM1616 107Q1525 107 1454 70Q1384 34 1344 -38Q1305 -109 1305 -213Q1305 -275 1321 -337Q1337 -399 1364 -456Q1392 -513 1426 -561Q1411 -621 1411 -691Q1411 -744 1423 -792Q1427 -806 1437 -806Q1445 -806 1444 -796Q1441 -776 1439 -754Q1437 -731 1437 -700Q1437 -642 1448 -590Q1458 -603 1468 -614Q1509 -659 1565 -698Q1621 -738 1690 -762Q1758 -786 1835 -786Q1907 -786 1967 -760Q2027 -733 2064 -684Q2100 -634 2100 -564Q2100 -520 2076 -474Q2053 -428 2010 -390Q1966 -351 1904 -327Q1843 -303 1767 -303Q1667 -303 1584 -347Q1501 -391 1455 -481Q1415 -410 1396 -337Q1377 -264 1377 -198Q1377 -102 1409 -42Q1441 18 1498 46Q1554 75 1627 75Q1757 75 1856 10Q1954 -56 2018 -193Q2030 -193 2030 -184Q1968 -36 1860 36Q1753 107 1616 107ZM1498 -548Q1485 -530 1473 -511Q1508 -429 1580 -379Q1652 -329 1761 -329Q1830 -329 1884 -350Q1939 -371 1976 -406Q2014 -441 2034 -484Q2054 -526 2054 -569Q2054 -622 2026 -662Q1997 -702 1948 -724Q1899 -747 1837 -747Q1775 -747 1712 -721Q1650 -695 1594 -650Q1539 -605 1498 -548ZM2137 0Q2096 0 2076 -30Q2057 -59 2057 -101Q2057 -140 2072 -182Q2088 -228 2116 -266Q2145 -304 2180 -328Q2214 -351 2248 -351Q2289 -351 2308 -323Q2328 -295 2328 -252Q2328 -222 2318 -189Q2308 -156 2291 -124Q2304 -111 2328 -111Q2356 -111 2376 -129Q2396 -147 2415 -193Q2427 -193 2427 -184Q2408 -138 2384 -116Q2359 -95 2321 -96Q2298 -96 2283 -109Q2255 -63 2216 -32Q2178 0 2137 0ZM2151 -22Q2174 -22 2197 -42Q2220 -61 2239 -86Q2258 -111 2266 -129Q2250 -158 2248 -172Q2245 -187 2245 -194Q2245 -213 2255 -223Q2265 -233 2275 -233Q2289 -233 2299 -221Q2301 -232 2302 -242Q2303 -251 2303 -260Q2303 -286 2294 -302Q2284 -319 2264 -319Q2243 -319 2220 -301Q2197 -283 2176 -253Q2156 -223 2141 -186Q2128 -155 2121 -128Q2114 -100 2114 -77Q2114 -52 2123 -37Q2132 -22 2151 -22ZM2319 8Q2355 -65 2388 -136Q2421 -208 2456 -273Q2476 -309 2490 -324Q2504 -338 2527 -338Q2535 -338 2544 -336Q2553 -333 2562 -333Q2568 -333 2571 -334Q2557 -326 2534 -294Q2512 -263 2489 -222Q2466 -181 2448 -145Q2467 -168 2488 -191Q2509 -214 2534 -235Q2558 -256 2592 -278Q2625 -301 2657 -316Q2689 -331 2708 -331Q2715 -331 2718 -330Q2718 -330 2707 -310Q2696 -291 2680 -260Q2663 -228 2646 -192Q2629 -157 2616 -124Q2602 -92 2598 -70Q2595 -57 2595 -46Q2595 -30 2601 -25Q2607 -20 2614 -20Q2633 -20 2653 -37Q2673 -54 2692 -80Q2710 -107 2726 -137Q2742 -167 2753 -193Q2765 -193 2765 -184Q2754 -157 2738 -124Q2721 -92 2700 -63Q2680 -34 2655 -15Q2630 4 2601 4Q2581 4 2560 -10Q2538 -24 2538 -62Q2538 -73 2540 -86Q2542 -98 2547 -113Q2555 -133 2566 -156Q2577 -179 2602 -219Q2609 -230 2610 -236Q2612 -242 2612 -246Q2612 -258 2601 -258Q2592 -258 2574 -248Q2557 -238 2531 -213Q2506 -189 2472 -145Q2437 -101 2392 -15Q2385 -2 2376 -1Q2368 0 2353 1Q2343 2 2334 2Q2325 3 2319 8ZM2774 4Q2733 4 2708 -22Q2682 -47 2682 -75Q2682 -98 2694 -118Q2705 -137 2724 -137L2725 -139Q2747 -179 2768 -220Q2788 -262 2813 -309Q2834 -348 2858 -373Q2883 -398 2916 -398Q2924 -398 2938 -394Q2952 -391 2952 -380Q2952 -372 2943 -372Q2936 -372 2928 -376Q2919 -380 2914 -380Q2895 -380 2882 -358Q2869 -336 2869 -311Q2869 -284 2878 -262Q2887 -241 2899 -221Q2911 -201 2920 -180Q2929 -160 2929 -136Q2929 -88 2910 -58Q2892 -29 2862 -14H2863Q2916 -14 2950 -64Q2985 -113 3019 -193Q3031 -193 3031 -184Q3012 -139 2989 -96Q2966 -53 2935 -25Q2904 3 2859 3Q2840 3 2824 -1Q2801 4 2774 4ZM2759 -102Q2759 -78 2770 -56Q2781 -34 2810 -23Q2836 -38 2850 -70Q2865 -101 2865 -135Q2865 -163 2859 -192Q2853 -221 2846 -249Q2840 -277 2840 -299Q2840 -306 2840 -312Q2841 -317 2842 -322Q2824 -295 2806 -259Q2787 -223 2770 -190Q2753 -157 2739 -136Q2759 -133 2759 -102ZM2726 -52Q2726 -36 2737 -24Q2748 -12 2770 -12Q2780 -12 2789 -14Q2768 -27 2756 -47Q2743 -67 2743 -93Q2734 -83 2730 -72Q2726 -62 2726 -52ZM3092 4Q3055 4 3026 -20Q2996 -44 2996 -93Q2996 -138 3018 -190Q3040 -241 3074 -280Q3103 -314 3139 -336Q3175 -358 3207 -358Q3229 -358 3245 -346Q3262 -333 3262 -309Q3262 -284 3243 -254Q3224 -224 3189 -198Q3174 -187 3151 -177Q3128 -167 3105 -160Q3082 -154 3067 -154Q3062 -142 3058 -122Q3053 -102 3053 -81Q3053 -56 3063 -36Q3073 -16 3100 -16Q3135 -16 3172 -40Q3209 -64 3242 -100Q3276 -135 3298 -170Q3310 -196 3323 -222Q3336 -247 3349 -272Q3369 -308 3383 -322Q3397 -337 3420 -337Q3428 -337 3437 -334Q3446 -332 3455 -332Q3461 -332 3464 -333Q3450 -325 3428 -294Q3405 -262 3382 -221Q3359 -180 3341 -144Q3360 -167 3381 -190Q3402 -213 3427 -234Q3451 -255 3484 -278Q3518 -300 3550 -315Q3582 -330 3601 -330Q3608 -330 3611 -329Q3611 -329 3600 -310Q3589 -290 3572 -258Q3556 -227 3539 -192Q3522 -156 3508 -124Q3495 -91 3491 -69Q3488 -56 3488 -45Q3488 -29 3494 -24Q3500 -19 3507 -19Q3526 -19 3546 -36Q3566 -53 3584 -80Q3603 -107 3619 -137Q3635 -167 3646 -193Q3658 -193 3658 -184Q3647 -157 3630 -124Q3614 -92 3594 -62Q3573 -33 3548 -14Q3523 5 3494 5Q3474 5 3452 -9Q3431 -23 3431 -61Q3431 -72 3433 -84Q3435 -97 3440 -112Q3448 -132 3459 -155Q3470 -178 3495 -218Q3502 -229 3504 -235Q3505 -241 3505 -245Q3505 -257 3494 -257Q3485 -257 3468 -247Q3450 -237 3424 -212Q3399 -188 3364 -144Q3330 -100 3285 -14Q3278 -1 3270 0Q3261 1 3246 2Q3236 3 3227 4Q3218 5 3212 9Q3224 -15 3236 -39Q3247 -63 3258 -86Q3224 -49 3181 -22Q3138 4 3092 4ZM3074 -172Q3088 -172 3121 -182Q3154 -193 3181 -216Q3207 -239 3221 -266Q3235 -294 3235 -313Q3235 -335 3219 -335Q3207 -335 3186 -319Q3165 -303 3134 -265Q3115 -241 3098 -213Q3081 -185 3074 -172ZM3853 -528Q3840 -509 3824 -480Q3808 -451 3794 -424Q3781 -397 3774 -383H3866Q3866 -379 3862 -370Q3859 -361 3849 -357H3762Q3750 -330 3734 -292Q3719 -254 3704 -213Q3690 -172 3680 -136Q3671 -101 3671 -79Q3671 -49 3679 -34Q3687 -20 3708 -20Q3735 -20 3760 -46Q3785 -73 3808 -113Q3830 -153 3847 -193Q3859 -193 3859 -184Q3848 -157 3832 -125Q3816 -93 3796 -64Q3775 -34 3750 -16Q3724 3 3693 3Q3651 3 3636 -20Q3621 -44 3621 -81Q3621 -108 3631 -146Q3641 -185 3656 -226Q3670 -267 3684 -302Q3698 -338 3706 -357H3642Q3642 -365 3649 -374Q3656 -383 3664 -383H3717Q3725 -399 3736 -423Q3746 -447 3764 -476Q3779 -500 3802 -514Q3826 -528 3853 -528ZM3875 0Q3838 0 3823 -22Q3808 -43 3808 -71Q3808 -86 3812 -102Q3815 -117 3820 -130L3887 -301Q3890 -309 3890 -315Q3890 -325 3885 -332Q3880 -340 3878 -343L3933 -345Q3948 -346 3954 -342Q3961 -337 3961 -331Q3961 -325 3954 -309Q3944 -285 3927 -249Q3910 -213 3894 -175Q3877 -137 3866 -104Q3854 -71 3854 -53Q3854 -40 3860 -31Q3867 -22 3883 -22Q3904 -22 3924 -38Q3945 -55 3963 -81Q3981 -107 3996 -137Q4012 -167 4023 -193Q4035 -193 4035 -184Q4025 -159 4009 -127Q3993 -95 3972 -66Q3952 -38 3928 -19Q3903 0 3875 0ZM3964 -407Q3951 -407 3942 -417Q3932 -427 3932 -441Q3932 -458 3946 -472Q3960 -485 3977 -485Q3991 -485 4001 -476Q4011 -467 4011 -453Q4011 -435 3997 -421Q3983 -407 3964 -407ZM4252 0Q4218 0 4202 -23Q4186 -46 4186 -77Q4186 -86 4187 -96Q4188 -105 4191 -115Q4177 -93 4158 -66Q4140 -40 4116 -20Q4093 -1 4064 -1Q4051 -1 4034 -7Q4018 -13 4006 -30Q3993 -47 3993 -80Q3993 -123 4012 -171Q4031 -219 4064 -262Q4097 -304 4139 -330Q4181 -357 4226 -357Q4262 -357 4294 -338Q4309 -366 4326 -400Q4343 -435 4360 -469Q4377 -503 4390 -532Q4403 -560 4410 -575Q4425 -610 4438 -620Q4452 -629 4471 -629Q4482 -629 4496 -626Q4509 -624 4522 -625Q4517 -620 4499 -592Q4481 -564 4455 -520Q4429 -475 4400 -422Q4370 -369 4342 -314Q4313 -258 4289 -207Q4265 -156 4251 -117Q4237 -78 4237 -58Q4237 -45 4243 -36Q4249 -26 4263 -26Q4282 -26 4302 -45Q4322 -64 4340 -92Q4359 -121 4374 -148Q4388 -176 4395 -193Q4407 -193 4407 -184Q4398 -163 4383 -132Q4368 -101 4348 -71Q4328 -41 4304 -20Q4279 0 4252 0ZM4071 -30Q4085 -30 4106 -46Q4127 -61 4151 -95Q4179 -135 4215 -195Q4251 -255 4286 -322Q4279 -328 4271 -331Q4263 -334 4249 -334Q4226 -334 4198 -314Q4171 -295 4144 -264Q4116 -233 4094 -197Q4071 -161 4058 -128Q4044 -94 4044 -70Q4044 -30 4071 -30ZM4612 3Q4589 3 4572 -10Q4554 -23 4554 -63Q4554 -80 4556 -95Q4559 -110 4563 -127Q4554 -112 4538 -90Q4522 -68 4502 -47Q4483 -26 4462 -12Q4442 2 4424 2Q4398 2 4382 -22Q4366 -45 4366 -83Q4366 -124 4385 -171Q4404 -218 4437 -261Q4470 -304 4513 -331Q4556 -358 4603 -358Q4626 -358 4647 -350Q4668 -343 4684 -326Q4691 -319 4691 -310Q4691 -304 4686 -300Q4681 -296 4673 -298Q4662 -333 4626 -333Q4609 -333 4587 -322Q4560 -308 4530 -278Q4499 -247 4472 -208Q4446 -170 4429 -131Q4412 -92 4412 -60Q4412 -27 4437 -27Q4459 -27 4482 -48Q4506 -69 4528 -100Q4549 -132 4567 -163Q4585 -194 4595 -213Q4610 -240 4623 -258Q4636 -276 4660 -276Q4671 -276 4682 -273Q4693 -270 4705 -272Q4675 -242 4652 -201Q4630 -160 4618 -120Q4606 -81 4606 -54Q4606 -24 4626 -24Q4642 -24 4660 -42Q4679 -60 4696 -88Q4714 -115 4729 -144Q4744 -172 4753 -193Q4758 -193 4762 -192Q4765 -191 4765 -184Q4764 -180 4762 -176Q4759 -171 4754 -160Q4746 -144 4732 -117Q4718 -90 4699 -62Q4680 -35 4658 -16Q4636 3 4612 3Z'
/** The vinyl lettering along the top of the windscreen, read from outside. */
/** A name in white vinyl over the screen. The last
 * argument sets another text and another screen. */
export function windscreenName(groups,{name=script,scale=.37,left=.07,at=[0,2.262,-3.034],facing=[0,.50,-.866],size=[1.24,.31]}={}){
  if(typeof document==='undefined')return
  const [wide,tall]=size
  const map=canvasMap(2048,512,(c,w,h)=>{
    c.fillStyle=c.strokeStyle='#fff'
    c.lineJoin=c.lineCap='round'
    c.save();c.translate(w*left,h*.655);c.scale(scale,scale)
    const text=new Path2D(name)
    c.lineWidth=30
    c.fill(text);c.stroke(text)
    c.restore()
    // The last letter runs back under the name in one long stroke.
    c.beginPath()
    c.moveTo(w*.925,h*.655);c.bezierCurveTo(w*.99,h*.60,w*.975,h*.86,w*.80,h*.835)
    c.bezierCurveTo(w*.62,h*.81,w*.45,h*.80,w*.27,h*.895)
    c.bezierCurveTo(w*.46,h*.835,w*.62,h*.845,w*.80,h*.868)
    c.bezierCurveTo(w*.995,h*.90,w*1.005,h*.56,w*.925,h*.655)
    c.closePath();c.fill();c.lineWidth=3;c.stroke()
  })
  map.anisotropy=16
  // White in every texel, so the edges do not darken at a distance.
  const m=new T.MeshStandardMaterial({name:'Windscreen name',color:0xf7f7f3,alphaMap:mask(map),transparent:true,depthWrite:false,side:T.DoubleSide,roughness:.45,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3})
  const aim=new T.Object3D()
  aim.position.set(...at)
  aim.lookAt(...at.map((v,i)=>v+facing[i]))
  for(const pane of groups.vidrios.children.filter(o=>o.material.name==='Car vidrio')){
    const g=new DecalGeometry(pane,aim.position,aim.rotation,new T.Vector3(wide,tall,.36))
    if(!g.attributes.position.count)continue
    const o=new T.Mesh(g,m)
    o.name='letrero'
    o.renderOrder=1
    groups.carroceria.add(o)
  }
}
function mask(map){
  // An alpha map reads the green channel, so lay the drawing over black.
  const {width:w,height:h}=map.image
  const flat=canvasMap(w,h,c=>{c.fillStyle='#000';c.fillRect(0,0,w,h);c.drawImage(map.image,0,0)})
  flat.colorSpace=T.NoColorSpace
  flat.anisotropy=16
  map.dispose()
  return flat
}

// A closed surface around rounded lumps that melt into one another. Each lump is
// [x, y, z, rx, ry, rz], and every point of the skin must be in sight of `eye`.
function moulded(lumps,eye,melt,tint,flat=-Infinity,across=60,down=44){
  const field=(x,y,z)=>{
    let d=1e9
    for(const [a,b,c,rx,ry,rz] of lumps){
      const X=x-a,Y=y-b,Z=z-c,k=Math.hypot(X/rx,Y/ry,Z/rz),g=Math.hypot(X/rx/rx,Y/ry/ry,Z/rz/rz)
      const e=g>1e-6?k*(k-1)/g:-Math.min(rx,ry,rz),h=Math.max(melt-Math.abs(d-e),0)/melt
      d=Math.min(d,e)-h*h*melt/4
    }
    return d
  }
  const at=[],normal=[],colour=[],faces=[],shade=new T.Color()
  for(let j=0;j<=down;j++)for(let i=0;i<=across;i++){
    const a=i/across*2*Math.PI,b=j/down*Math.PI,v=[Math.sin(b)*Math.sin(a),Math.cos(b),Math.sin(b)*Math.cos(a)]
    // Walk in from outside until the skin.
    let t=12
    for(let k=0;k<70;k++){
      const d=field(eye[0]+v[0]*t,eye[1]+v[1]*t,eye[2]+v[2]*t)
      t-=d*.8
      if(Math.abs(d)<1e-3)break
    }
    const p=v.map((c,k)=>eye[k]+c*t),e=.02
    const n=[0,1,2].map(k=>field(...p.map((c,q)=>q===k?c+e:c))-field(...p.map((c,q)=>q===k?c-e:c)))
    const long=Math.hypot(...n)||1
    at.push(p[0],Math.max(flat,p[1]),p[2]);normal.push(...n.map(c=>c/long))
    tint(shade,...p);colour.push(shade.r,shade.g,shade.b)
    if(i<across&&j<down){
      const q=j*(across+1)+i
      faces.push(q,q+across+1,q+1,q+1,q+across+1,q+across+2)
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(at,3))
  g.setAttribute('normal',new T.Float32BufferAttribute(normal,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colour,3))
  g.setIndex(faces)
  return g
}

/** The flocked puppy of so many taxis. It lies on the dash, and its head hangs
 * from a hook inside the neck, so every bump sets it nodding. */
function puppy(parent,{at:place,size=1,turn=-.6}){
  const paint=(name,at)=>new T.MeshStandardMaterial({name:'Nodding dog '+name,roughness:1,...at})
  const m={
    coat:paint('coat',{vertexColors:true}),ear:paint('ears',{color:0x4a2611}),tan:paint('paws',{color:0xd39a5c}),brown:paint('tail',{color:0x7d4420}),
    black:paint('nose',{color:0x0d0b0b,roughness:.22}),white:paint('glint',{color:0xffffff,roughness:.3}),mouth:paint('mouth',{color:0x2a1410}),
    tongue:paint('tongue',{color:0xe0627a,roughness:.5}),collar:paint('collar',{color:0xc41d25,roughness:.5}),tag:paint('tag',{color:0xe2b23a,roughness:.25,metalness:.85})
  }
  const brown=new T.Color(0x8a4c24),tan=new T.Color(0xdca667)
  const soft=(v,from,to)=>T.MathUtils.smoothstep(v,Math.min(from,to),Math.max(from,to))*(from<to?1:-1)+(from<to?0:1)
  const ball=(to,mat,x,y,z,rx,ry,rz,ax=0,ay=0,az=0)=>{
    const part=mesh(to,new T.SphereGeometry(1,24,16),mat,x,y,z,ax,ay,az)
    part.scale.set(rx,ry,rz)
    return part
  }
  // Built in centimetres, looking along +Z.
  const o=group(parent,...place)
  o.name='perrito'
  o.scale.setScalar(.01*size)
  o.rotation.y=turn
  const body=group(o)
  mesh(body,moulded([[0,1.75,-2.3,1.65,1.6,3],[0,2.2,.5,1.5,1.75,1.4],[0,3.7,1.05,.95,1.5,.95],[-1.45,1.3,-3.7,.9,1.35,1.65],[1.45,1.3,-3.7,.9,1.35,1.65]],
    [0,2,-1.2],.9,(c,x,y,z)=>c.lerpColors(brown,tan,soft(z,1.35,1.8)*soft(Math.abs(x),1.15,.75)),0),m.coat)
  for(const s of [-1,1]){
    // Forelegs stretched out in front, hind feet beside the haunches.
    ball(body,m.brown,s*1.05,.62,1.5,.55,.6,1.5)
    ball(body,m.tan,s*1.1,.48,3.0,.62,.48,.85)
    ball(body,m.tan,s*2.0,.42,-2.7,.5,.42,1)
    for(const k of [-1,1])tube(body,m.mouth,.035,[[s*1.1+k*.2,.72,3.55],[s*1.1+k*.21,.5,3.82],[s*1.1+k*.2,.24,3.76]],6,5)
  }
  tube(body,m.brown,.3,[[0,1.3,-5],[.5,.8,-5.8],[1.5,.42,-5.9],[2.4,.34,-5.2]],18,10)
  ball(body,m.tan,2.45,.34,-5.13,.3,.3,.34)
  mesh(body,new T.TorusGeometry(1.06,.2,10,36),m.collar,0,3.95,1.07,Math.PI/2+.12)
  mesh(body,new T.CylinderGeometry(.42,.42,.09,24),m.tag,0,3.25,2.22,Math.PI/2-.2)
  batch(body)
  const head=group(o,0,4.75,1.15),face=group(head,0,1.35,.35)
  mesh(face,moulded([[0,.15,0,1.75,1.65,1.7],[0,-.5,1.75,.85,.7,1.15],[-.75,-.55,.85,.8,.75,.85],[.75,-.55,.85,.8,.75,.85],[-.62,.72,1.0,.55,.5,.5],[.62,.72,1.0,.55,.5,.5]],
    [0,0,.3],.55,(c,x,y,z)=>{
      const muzzle=soft(z,1.45,1.95)*soft(y,.25,-.1),brow=soft(Math.hypot(Math.abs(x)-.62,(y-1.02)*1.2),.42,.26)*soft(z,.7,1)
      const jaw=soft(y,-.62,-.95)*soft(z,.1,.7)
      c.lerpColors(brown,tan,Math.max(muzzle,brow,jaw))
    }),m.coat)
  for(const s of [-1,1]){
    ball(face,m.ear,s*1.72,-.3,-.1,.3,1.5,.85,-.12,0,s*.2)
    ball(face,m.black,s*.7,.3,1.52,.33,.38,.24,0,s*.3)
    ball(face,m.white,s*.7-.09,.45,1.75,.085,.095,.05)
    tube(face,m.mouth,.045,[[0,-.62,2.92],[s*.2,-.82,2.78],[s*.5,-.78,2.42],[s*.68,-.62,2.05]],10,5)
  }
  ball(face,m.black,0,-.14,2.82,.42,.32,.28)
  tube(face,m.mouth,.045,[[0,-.35,2.93],[0,-.62,2.92]],2,5)
  ball(face,m.tongue,0,-1.0,2.62,.27,.34,.1,-.25)
  batch(face)
  o.traverse(part=>{if(part.isMesh)part.castShadow=part.receiveShadow=true})

  // Nod, tilt and turn: three loose springs that take long to settle. A slow
  // tremble of the car keeps them going at a standstill.
  const at=[0,0,0],speed=[0,0,0],stiff=[95,70,38]
  let last=null
  return ({lateral=0,forward=0,roll=0,pitch=0,heave=0},time)=>{
    let left=last===null?0:time-last
    last=time
    if(left<0||left>.25){at.fill(0);speed.fill(0);left=0}
    // The push comes in car axes; turn it to the way the dog looks.
    const c=Math.cos(turn),n=Math.sin(turn),clamp=T.MathUtils.clamp
    const side=clamp(lateral/9.81,-1,1)*.5+roll,back=-clamp(forward/9.81,-1,1)*.55+pitch
    const push=[back*c+side*n-clamp(heave*5,-.25,.25),side*c-back*n,side*.7]
    while(left>1e-6){
      const dt=Math.min(left,1/120)
      left-=dt
      for(const i of [0,1,2]){
        speed[i]+=(stiff[i]*(push[i]-at[i])-1.9*speed[i])*dt
        at[i]=clamp(at[i]+speed[i]*dt,-.42,.42)
      }
    }
    head.rotation.set(at[0]+.15*Math.sin(time*7.4)*(.75+.25*Math.sin(time*.9)),at[2]+.13*Math.sin(time*1.9),at[1]+.06*Math.sin(time*3.7+.6))
  }
}

const kinds={pine:freshener,dancer,dog:puppy,rosary,dice:plushDice}
/** Everything in `trinkets`. `outside` also hangs its `mirror`, for views
 * without the live one. Give the result the view of each frame. */
export function ornaments(parent,trinkets,outside=false){
  if(outside&&trinkets.mirror){
    const black=new T.MeshStandardMaterial({name:'Cab mirror',color:0x141416,roughness:.6}),glass=new T.MeshStandardMaterial({name:'Cab mirror glass',color:0x8d979c,roughness:.12,metalness:.9})
    const {at,stalk=.115}=trinkets.mirror,o=group(parent,...at,0,-.3)
    block(o,black,.25,.066,.022,0,0,0,.009)
    block(o,glass,.236,.052,.002,0,0,.0115)
    tube(o,black,.006,[[0,.02,-.008],[0,.02+(stalk-.02)*.53,-.02],[0,stalk,0]],8,8)
    batch(o)
  }
  const moves=Object.keys(kinds).filter(kind=>trinkets[kind]).map(kind=>kinds[kind](parent,trinkets[kind]))
  return view=>{
    // The race clock stands still in the garage and before the start; they do not.
    const time=view.time||performance.now()/1000
    for(const move of moves)move(view,time)
  }
}
