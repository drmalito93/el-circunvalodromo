import {clamp} from './stages.js'

// Force feedback for wheels that follow the USB standard for it (HID PID),
// among them Moza, PXN, Simucube, VRS, Cammus and Asetek. The wheel describes its own reports, so this
// finds each field by what it means and never assumes where it sits.
const page=0x0f0000,axes=[0x010030,0x010031],ordinals=[0x0a0001,0x0a0002]
const P=n=>page+n
const block=P(0x22),magnitude=P(0x70),operation=[P(0x79),P(0x7a),P(0x7b)],loops=P(0x7c)
const effects=[0x26,0x27,0x30,0x31,0x32,0x33,0x34,0x40,0x41,0x42,0x43,0x28].map(P)
const controls=[0x97,0x98,0x99,0x9a,0x9b,0x9c].map(P),loadStates=[0x8c,0x8d,0x8e].map(P)
const duration=P(0x50),gain=P(0x52),directionOn=P(0x56),deviceGain=P(0x7e),blocksOf=P(0x83),managed=P(0xa9)
const constant=P(0x26),enable=P(0x97),stopAll=P(0x99),reset=P(0x9a),start=P(0x79),loaded=P(0x8c)

const usagesOf=item=>item.usages?.length?[...item.usages]:
  item.isRange||item.usageMaximum?Array.from({length:clamp((item.usageMaximum||0)-(item.usageMinimum||0)+1,0,64)},(_,i)=>item.usageMinimum+i):[]
// One report as a list of fields with their place in it. `item` describes
// `count` neighbours of `size` bits. An array holds the number of a choice.
export function layoutOf(report){
  let at=0
  const fields=[]
  for(const item of report.items||[]){
    const size=item.reportSize||0,count=item.reportCount||0,usages=usagesOf(item)
    if(!item.isConstant&&size&&count)fields.push({at,size,count,usages,array:!!item.isArray,
      low:item.logicalMinimum||0,high:item.logicalMaximum||0})
    at+=size*count
  }
  return {id:report.reportId||0,fields,bytes:Math.ceil(at/8)}
}
const has=(layout,...usages)=>usages.every(u=>layout.fields.some(f=>f.usages.includes(u)))

export function pidLayout(device){
  const find=(kind,...usages)=>device.collections.flatMap(c=>c[kind]||[]).map(layoutOf).find(l=>has(l,...usages))
  const layout={
    effect:find('outputReports',block,constant,duration),
    // A periodic effect also has a magnitude, next to its period.
    force:device.collections.flatMap(c=>c.outputReports||[]).map(layoutOf).find(l=>has(l,block,magnitude)&&!has(l,P(0x72))),
    operate:find('outputReports',block,start),control:find('outputReports',enable),gain:find('outputReports',deviceGain),
    create:find('featureReports',constant),load:find('featureReports',block,loaded),pool:find('featureReports',managed)||find('featureReports',blocksOf)
  }
  return layout.effect&&layout.force&&layout.operate?layout:null
}

// Chrome on Windows cannot see the original description of the wheel. It
// pieces one together in which the choices of a list lose their order, so
// restore the order of the standard. Elsewhere the wheel's own order holds.
const shuffled=()=>/Windows/.test(globalThis.navigator?.userAgent||'')
export function choices(field,mend=shuffled()){
  if(!mend)return field.usages
  const known=[effects,operation,controls,loadStates].find(list=>field.usages.some(u=>list.includes(u)))
  if(!known)return field.usages
  return [...field.usages].sort((a,b)=>(known.indexOf(a)+99)%99-(known.indexOf(b)+99)%99)
}
function setBits(data,at,size,value){
  for(let i=0;i<size;i++){
    const bit=Math.floor(value/2**i)%2
    if(bit)data[(at+i)>>3]|=1<<((at+i)&7)
  }
}
export function getBits(data,at,size){
  let value=0
  for(let i=0;i<size;i++)if(data[(at+i)>>3]>>((at+i)&7)&1)value+=2**i
  return value
}
// Some wheels declare a range of nothing at all. The width is then the range.
const range=field=>field.high>field.low?[field.low,field.high]:[0,2**field.size-1]
const put=(data,field,n,value)=>setBits(data,field.at+n*field.size,field.size,value<0?value+2**field.size:value)

// `values` gives numbers by usage. `pick` lists the choices to make. Fields
// that nobody mentions stay at zero.
export function encode(layout,values=new Map(),pick=[],mend){
  const data=new Uint8Array(layout.bytes)
  for(const field of layout.fields){
    if(field.array){
      const list=choices(field,mend)
      pick.filter(u=>list.includes(u)).slice(0,field.count).forEach((u,i)=>put(data,field,i,field.low+list.indexOf(u)))
      continue
    }
    for(let n=0;n<field.count;n++){
      const usage=field.usages[Math.min(n,field.usages.length-1)]
      if(pick.includes(usage))put(data,field,n,1)
      else if(values.has(usage)){
        const value=values.get(usage)
        put(data,field,n,typeof value==='function'?Math.round(value(range(field),field)):value)
      }
    }
  }
  return data
}
const most=([,high])=>high,forever=(_,field)=>2**field.size-1
// A quarter of a circle, east, is the direction in which a wheel turns.
const east=([low,high])=>low+(high-low+1)/4

// Peak torque in newton metres. A strong motor only gets part of its range:
// a rally car on a direct drive base must not hurt anybody's wrists.
// A model that is not listed counts as the strongest of its maker.
const makers={
  0x346e:{most:21,id:p=>p&~0x10,models:{5:3.9,4:5.5,2:9,6:12,0:21}},
  0x11ff:{most:10,models:{0x3245:3.2,0x1212:10,0x1112:6,0x1211:6}},
  0x16d0:{most:35,models:{0x0d61:17,0x0d60:25,0x0d5f:32}},
  0x3416:{most:12,models:{0x0301:5,0x0302:12}},
  0x2433:{most:27,models:{0xf303:12,0xf301:18,0xf300:27}},
  // This maker number belongs to a chip and is shared by many devices.
  0x0483:{most:20,only:[0xa355]}
}
export const standard=({vendorId,productId})=>!!makers[vendorId]&&makers[vendorId].only?.includes(productId)!==false
export const filters=Object.entries(makers).flatMap(([id,{only}])=>only?
  only.map(productId=>({vendorId:Number(id),productId})):[{vendorId:Number(id),usagePage:1}])
const comfortable=4.5
export function share(device){
  const {most=35,models={},id=p=>p}=makers[device.vendorId]||{}
  return Math.min(1,comfortable/(models[id(device.productId)]||most))
}

export class PidMotor{
  constructor(device,layout,wait=ms=>new Promise(done=>setTimeout(done,ms))){
    Object.assign(this,{device,layout,wait,block:1,share:share(device)})
  }
  send(name,values,pick){
    const report=this.layout[name]
    return report?this.device.sendReport(report.id,encode(report,values,pick)):null
  }
  async feature(report){
    const view=await this.device.receiveFeatureReport(report.id)
    const data=new Uint8Array(view.buffer,view.byteOffset,view.byteLength)
    // The number of the report comes first when it has one.
    return report.id&&data[0]===report.id&&data.length>report.bytes?data.subarray(1):data
  }
  async begin(){
    for(const step of [reset,stopAll,enable]){
      // Some wheels, such as the VRS, leave a few of these out.
      if(!this.layout.control||!has(this.layout.control,step))continue
      await this.send('control',undefined,[step])
      await this.wait(step===reset?60:10)
    }
    await this.send('gain',new Map([[deviceGain,most]]))
    const {pool,create,load}=this.layout
    // Several wheels are only ready to make an effect once this was read.
    if(pool)try{await this.feature(pool)}catch{/* Not every wheel answers. */}
    if(create&&load){
      await this.device.sendFeatureReport(create.id,encode(create,undefined,[constant]))
      const at=await this.allotted(load)
      if(!at)return false
      this.block=at
    }
    await this.send('effect',new Map([[block,this.block],[duration,forever],[gain,most],[directionOn,1],[ordinals[0],east],
      // Some descriptions name the direction after the axis. Its flag of one
      // bit stays off, because the direction already says it all.
      [axes[0],(r,field)=>field.size>1?east(r):0]]),[constant])
    await this.force(0)
    await this.send('operate',new Map([[block,this.block],[loops,1]]),[start])
    return true
  }
  // The wheel says where it put the effect, or that it has no room.
  async allotted(load){
    const at=load.fields.find(f=>f.usages.includes(block)),state=load.fields.find(f=>f.usages.includes(loaded))
    for(let i=0;i<10;i++){
      await this.wait(5)
      const data=await this.feature(load),index=getBits(data,at.at,at.size)
      const said=state.array?choices(state)[getBits(data,state.at,state.size)-state.low]:
        state.usages.find((u,n)=>getBits(data,state.at+n*state.size,state.size))
      if(said===loaded&&index)return index
      if(said&&said!==loaded)return 0
    }
    return 0
  }
  // From -1 to 1 of what is comfortable.
  force(x){
    x*=this.share
    return this.send('force',new Map([[block,this.block],[magnitude,([low,high],field)=>{
      // A field that claims no negative values still takes them.
      if(low>=0){high=2**(field.size-1)-1;low=-high}
      return x<0?-x*low:x*high
    }]]))
  }
}
