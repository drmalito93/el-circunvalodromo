import * as T from 'three'
import {group,mesh,block,batch,tube} from '../dacia1300/cabParts.js'
import {headLining} from './cabins.js'
import {finishes,weave,pad,beam,hood,roundVent,ventSlats,knob,radio,seat,pedals,doorCard,belt,footwell,visors,handbrake,gaiter,surface} from './upholstery.js'

// Whole cabins for the cars that come as a shell: the BMW 2002, the Swift and
// the Corsa. half is the inner half width at the belt, wheel and dial are the
// [x, y, z] of the steering wheel and the clocks in fittings.js.
export function furnish(groups,spec,m,dash){
  const o=group(groups.interior),{half,wheel,belt:line,seat:chair,bench,door,lever}=spec
  const [dx]=wheel,low=chair.y-.2
  dash(o)
  footwell(o,m,{half:half-.01,top:line-.09,low:spec.sill??.2,front:spec.front,back:door[0]+.05})
  // Carpet up the sills, all along.
  for(const s of [-1,1])surface(o,m.carpet,12,3,(u,v)=>[s*(half+.004),(spec.sill??.18)+(low-(spec.sill??.1))*v,spec.front+(spec.rear-spec.front)*u])
  pedals(o,m,dx,line-.42,spec.front+.18)
  // Tunnel, with the lever in its boot, and the hand brake.
  pad(o,m.carpet,[.24,.2,1.75],{r:.06,crown:0},0,low+.02,.18)
  gaiter(o,m,0,lever[1]-.075,lever[2],.06,.07)
  handbrake(o,m,.0,low+.135,chair.z+.06)
  for(const s of [-1,1]){
    seat(o,m,{...chair,x:s*chair.x})
    doorCard(o,m,{s,x:half,top:line,low:low+.02,from:door[0],to:door[1],...spec.card})
    doorCard(o,m,{s,x:half-.005,top:line+(spec.rearRise??.01),low:low+.02,from:door[1]+.012,to:spec.rear,strip:spec.card?.strip,winder:false,speaker:false})
    belt(o,m,s,[half-.045,spec.post[0]],low+.06,spec.post[1],spec.post[2])
  }
  // The bench behind and the shelf under the tail glass.
  const wide=bench.wide??2*half-.2
  pad(o,m.vinyl,[wide,.16,.5],{r:.05,crown:.004},0,bench.y,bench.z,.1)
  const back=group(o,0,bench.y+.05,bench.z+.24,.34-Math.PI/2)
  pad(back,m.vinyl,[wide,.12,.56],{r:.045,crown:.004},0,0,.28)
  for(const s of [-1,1]){
    pad(o,m.cloth,[wide*.42,.05,.42],{r:.018,channels:chair.channels,cross:chair.cross,crown:.01},s*wide*.235,bench.y+.068,bench.z,.1)
    pad(back,m.cloth,[wide*.42,.04,.46],{r:.018,channels:chair.channels,cross:chair.cross,crown:.01},s*wide*.235,.05,.29)
  }
  const [y,z,deep]=spec.shelf
  pad(o,m.vinyl,[2*(spec.shelfHalf??half-.03),.022,deep],{r:.009,crown:0},0,y,z)
  for(const s of [-1,1])for(let i=0;i<7;i++)block(o,m.black,.16,.002,.005,s*(half-.25),y+.0118,z-.06+.018*i)
  if(spec.visor)visors(o,m,spec.visor)
  if(spec.roof)headLining(o,m.roof,spec.roof.half,spec.roof.crown,spec.roof.drop)
  batch(o)
  for(const part of o.children){
    part.name='interior '+(part.material.name??'')
    part.castShadow=part.receiveShadow=true
  }
}
export const common=()=>({
  black:{color:0x0b0b0c,roughness:.55},rubber:{color:0x151516,roughness:.9},metal:{color:0xb9bcc0,roughness:.26,metalness:.85},
  strap:{color:0x17171a,roughness:.75},clear:{color:0xd8dadb,roughness:.3}
})
export const cloth=(map,color=0xffffff)=>({color:map?0xffffff:color,map,roughness:.92})

/** Black vinyl, pleated seats and three deep round clocks. */
export function bmwCabin(groups){
  const m=finishes({...common(),
    dash:{color:0x161617,roughness:.62},vinyl:{color:0x1b1b1d,roughness:.5},cloth:{color:0x202022,roughness:.46},
    carpet:cloth(weave('#1a1a1b',[['#2b2b2d',500,2]]),0x1a1a1b),roof:{color:0xb9b4a6,roughness:.95},wood:{color:0x3a2416,roughness:.4}})
  furnish(groups,{half:.7,wheel:[-.345,.83,-.34],belt:.88,front:-.98,door:[-.62,.47],rear:1.2,rearRise:.012,lever:[0,.56,-.14],
    seat:{x:.33,z:.26,y:.47,wide:.5,back:.58,lean:.24,bolster:.012,channels:9},bench:{y:.42,z:.90},shelf:[.862,1.27,.30],shelfHalf:.56,post:[.60,1.19,.52],
    visor:{x:.29,y:1.296,z:-.335,tilt:.2},card:{speaker:false},
    roof:{half:.5,crown:[[-.36,1.324],[-.2,1.338],[.25,1.355],[.7,1.354],[.85,1.346],[.98,1.322]],drop:x=>.45*x**4}},m,o=>{
    // Padded top with a thin lip, a recessed face and a tray under it.
    beam(o,m.dash,[[-.9,.72],[-.88,.862,.02],[-.70,.878,.03],[-.545,.862,.03],[-.522,.838,.012],[-.545,.822,.012],[-.585,.812,.02],[-.578,.70,.02],[-.60,.655,.03],[-.74,.63]],-.69,.69,{bow:.05,ends:false,tuck:[-.6,-.82]})
    // The cowl behind the top closes the way to the engine bay.
    beam(o,m.black,[[-.74,.842],[-.90,.852],[-1.02,.852],[-1.03,.80]],-.55,.55,{ends:false,bow:-.13,tuck:[-.86,-1.02]})
    beam(o,m.vinyl,[[-.66,.645],[-.50,.632,.02],[-.485,.602,.01],[-.50,.594,.01],[-.66,.604]],.06,.68,{bow:.05})
    // Bright line across the face and the glove box with its lock.
    block(o,m.metal,1.32,.005,.005,0,.806,-.573,.001)
    block(o,m.vinyl,.44,.098,.012,.40,.748,-.573,.006,-.05)
    knob(o,m.metal,m.black,.40,.784,-.566,.011,.008)
    hood(o,m.dash,{x:-.345,y:.862,z:-.508,width:.315,height:.108,wall:.014,depth:.17,tilt:-.14,rake:.045,round:.32,below:.92})
    for(const s of [-1,1])ventSlats(o,m.black,m.black,s*.62,.845,-.552,.085,.02,-.2,3)
    // Centre stack: radio, sliders of the heater, ashtray and the clock.
    block(o,m.dash,.25,.30,.13,.03,.70,-.61,.018,-.08)
    radio(o,m,.03,.765,-.538,-.08)
    block(o,m.black,.19,.066,.008,.03,.695,-.541,.004,-.08)
    for(let i=0;i<3;i++){
      block(o,m.clear,.13,.0018,.002,.03,.715-.02*i,-.5358,0,-.08)
      knob(o,m.metal,null,-.02+.05*i,.715-.02*i,-.536,.007,.014)
    }
    block(o,m.metal,.12,.03,.008,.03,.632,-.541,.003,-.08)
    block(o,m.black,.11,.02,.004,.03,.632,-.536,.002,-.08)
    // Switches either side of the column, stalks and the column itself.
    for(const [x,y] of [[-.545,.785],[-.505,.785],[-.145,.785]])knob(o,m.black,m.clear,x,y,-.575,.013,.02)
    column(o,m,-.345,.83,-.34)
  })
}
export function column(o,m,x,y,z){
  const c=group(o,x,y,z,-.42)
  mesh(c,new T.CylinderGeometry(.032,.036,.2,24),m.dash,0,-.004,-.135,Math.PI/2)
  pad(c,m.dash,[.09,.075,.13],{r:.025,crown:0},0,-.016,-.125)
  for(const [s,up] of [[-1,.018],[1,.01]]){
    tube(c,m.black,.0045,[[s*.03,0,-.095],[s*.10,up,-.085],[s*.145,up*1.4,-.07]],8,8)
    tube(c,m.black,.0068,[[s*.125,up*1.25,-.077],[s*.158,up*1.5,-.066]],1,10)
  }
  mesh(c,new T.CylinderGeometry(.011,.011,.02,16),m.metal,.052,-.03,-.10,0,0,Math.PI/2)
}

/** Charcoal plastics and bucket seats with flecked cloth. */
export function swiftCabin(groups){
  const m=finishes({...common(),
    dash:{color:0x1d1e20,roughness:.78},vinyl:{color:0x242528,roughness:.8},
    cloth:cloth(weave('#26282c',[['#8e2a30',260,4],['#5c6470',420,3],['#3a3e46',700,3]]),0x26282c),carpet:cloth(weave('#191a1c',[['#292a2d',500,2]]),0x191a1c),roof:{color:0xa7a294,roughness:.95}})
  furnish(groups,{half:.665,wheel:[-.33,.79,-.275],belt:.86,front:-.86,door:[-.62,.50],rear:1.35,rearRise:.025,lever:[0,.555,-.12],
    seat:{x:.32,z:.27,y:.44,wide:.52,back:.56,lean:.27,bolster:.05,cross:7,rest:true},bench:{y:.44,z:.99},shelf:[.875,1.42,.40],post:[.565,1.13,.555],
    visor:{x:.27,y:1.250,z:.0,wide:.33,tilt:.2},card:{strip:false}},m,o=>{
    beam(o,m.dash,[[-.93,.70],[-.91,.842,.02],[-.70,.856,.04],[-.52,.838,.04],[-.488,.80,.025],[-.50,.735,.02],[-.49,.70,.02],[-.47,.655,.03],[-.50,.59,.03],[-.62,.56]],-.655,.655,{bow:.05,ends:false,tuck:[-.62,-.93]})
    hood(o,m.dash,{x:-.33,y:.826,z:-.452,width:.33,height:.116,wall:.017,depth:.17,tilt:-.14,rake:.06,round:.3,below:.95})
    // Pods with the switches of the lamps and the wipers, as on the GTi.
    for(const s of [-1,1]){
      pad(o,m.dash,[.05,.085,.1],{r:.018,crown:0},-.33+s*.205,.812,-.44,.1)
      for(let i=0;i<3;i++)block(o,m.black,.03,.017,.006,-.33+s*.205,.838-.022*i,-.387,.003,-.1)
    }
    for(const s of [-1,1])ventSlats(o,m.black,m.black,s*.60,.795,-.482,.085,.05,-.15,4)
    // Middle: twin vents, three turning heater knobs, radio, tray.
    block(o,m.dash,.235,.33,.12,0,.69,-.51,.018,-.1)
    for(const s of [-1,1])ventSlats(o,m.black,m.black,s*.053,.808,-.436,.094,.046,-.1,4)
    block(o,m.black,.205,.058,.006,0,.742,-.447,.004,-.1)
    for(let i=-1;i<2;i++)knob(o,m.rubber,m.clear,i*.063,.742,-.4445,.018,.014,-.1)
    radio(o,m,0,.683,-.4415,-.1,'#8fd08a')
    block(o,m.black,.19,.05,.03,0,.622,-.447,.006,-.1)
    block(o,m.dash,.2,.012,.09,0,.592,-.43,.005)
    // Glove box and the tray above it.
    block(o,m.vinyl,.40,.13,.02,.385,.688,-.474,.012,.12)
    block(o,m.black,.07,.02,.006,.385,.732,-.4585,.004,.12)
    block(o,m.black,.38,.022,.02,.385,.782,-.487,.005,-.1)
    column(o,m,-.33,.79,-.275)
  })
}

/** Rounded grey-blue dash with round vents at the ends. */
export function corsaCabin(groups){
  const m=finishes({...common(),
    dash:{color:0x2a2d33,roughness:.82},vinyl:{color:0x30343b,roughness:.82},
    cloth:cloth(weave('#343a45',[['#5f7391',420,4],['#232730',700,3],['#7f8c9f',160,2]]),0x343a45),carpet:cloth(weave('#1d1f23',[['#2d3036',500,2]]),0x1d1f23),roof:{color:0xb4b3ac,roughness:.95}})
  furnish(groups,{half:.685,wheel:[-.34,.845,-.30],belt:.895,front:-.92,door:[-.72,.35],rear:1.28,lever:[0,.6,-.14],
    seat:{x:.33,z:.24,y:.485,wide:.52,back:.58,lean:.25,bolster:.034,cross:6,rest:true},bench:{y:.47,z:.98},shelf:[.93,1.31,.34],shelfHalf:.60,post:[.565,1.19,.385],
    visor:{x:.26,y:1.312,z:-.115,wide:.30,tilt:.14},card:{strip:false}},m,o=>{
    beam(o,m.dash,[[-.99,.74],[-.97,.905,.02],[-.76,.925,.08],[-.55,.898,.08],[-.488,.835,.06],[-.505,.755,.05],[-.475,.69,.04],[-.50,.615,.05],[-.64,.585]],-.675,.675,{bow:.06,ends:false,tuck:[-.70,-.99]})
    hood(o,m.dash,{x:-.34,y:.884,z:-.468,width:.29,height:.12,wall:.022,depth:.2,tilt:-.16,rake:.05,round:.85,below:.75})
    for(const s of [-1,1])roundVent(o,m.black,m.black,s*.60,.835,-.482,.036,-.2)
    // Swelling middle with vents, display, heater and radio.
    pad(o,m.dash,[.27,.36,.15],{r:.045,crown:0},0,.752,-.53,-.12)
    for(const s of [-1,1])roundVent(o,m.black,m.black,s*.062,.868,-.455,.034,-.14)
    block(o,m.black,.09,.018,.006,0,.822,-.4495,.004,-.12)
    radio(o,m,0,.780,-.4475,-.12,'#e0a63c')
    block(o,m.black,.2,.052,.006,0,.716,-.4495,.006,-.12)
    for(let i=-1;i<2;i++)knob(o,m.dash,m.clear,i*.062,.716,-.4465,.019,.014,-.12)
    block(o,m.black,.17,.045,.02,0,.657,-.452,.008,-.12)
    pad(o,m.vinyl,[.42,.14,.03],{r:.012,crown:0},.40,.705,-.492,.05)
    block(o,m.black,.075,.02,.006,.40,.752,-.4745,.004,.05)
    column(o,m,-.34,.845,-.30)
  })
}
