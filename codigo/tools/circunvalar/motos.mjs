// Las motos del tráfico, para trafico.mjs: mallas de Bogotown (dist/autos, CC BY 4.0, ver ASSETS.md)
// con un conductor hecho de volúmenes sencillos. El conductor y la maleta de domicilios siguen
// las medidas de dist/rides.js de Bogotown, © 2026 Julián Núñez y colaboradores (MIT, ver cerros/LICENSE).
// La maleta va sin marcas.
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {join} from 'node:path'
import * as T from 'three'

const looks={
  'moto-domicilios':{mesh:'boxer',jacket:0xf0501c,trousers:0x253b58,helmet:0x38393e,skin:0x9d6246,box:true},
  'moto-trabajo':{mesh:'boxer',jacket:0x256575,trousers:0x303442,helmet:0xb9322c,skin:0xaf7150},
  'moto-naked':{mesh:'fz',jacket:0x23262b,trousers:0x303442,helmet:0xe4e4e0,skin:0xb97751},
  'moto-scooter':{mesh:'nmax',jacket:0x9c744c,trousers:0x2b3a55,helmet:0x28323b,skin:0xd99a71}
}
export const names=Object.keys(looks)
const white=[255,255,255],rgb=hex=>[hex>>16,hex>>8&255,hex&255]

export async function motos(folder){
  const index=JSON.parse(await readFile(join(folder,'indice.json'),'utf8')),made={}
  for(const name of names){
    const look=looks[name],card=index[look.mesh]
    made[name]=[...body(card,gunzipSync(await readFile(join(folder,look.mesh+'.bin')))),...rider(card,look),...look.box?box(card):[]]
  }
  return made
}
// 16 bytes por vértice: posición int16, normal int8, sombra, color y dos marcas; el frente es -z.
function body(card,data){
  const list=[],[,radius,front,back]=card.ejes
  for(const [piece,[from,count,indices]] of Object.entries(card.cerca)){
    const index=Array.from({length:indices},(_,i)=>data.readUInt16LE(from+count*16+2*i)),groups=new Map()
    const at=i=>{
      const o=from+16*i
      return {p:[0,2,4].map(k=>data.readInt16LE(o+k)/card.escala),n:[6,7,8].map(k=>data.readInt8(o+k)/127),
        c:piece==='chapa'?white:[10,11,12].map(k=>data[o+k]),mark:data[o+13]}
    }
    const vertices=Array.from({length:count},(_,i)=>at(i))
    for(let i=0;i<indices;i+=3){
      const tri=index.slice(i,i+3),v=vertices[tri[0]]
      const kind=piece==='chapa'?0:piece==='luna'?2:piece==='faro'?v.mark<16?4:v.mark<48?5:6:1
      const hub=piece==='rin'?v.p[2]<0?front:back:null,key=kind+'/'+hub
      if(!groups.has(key))groups.set(key,{kind,vertices:[],index:[],hub:hub===null?[0,0]:[radius,hub],map:new Map()})
      const g=groups.get(key)
      for(const k of tri){
        if(!g.map.has(k)){g.map.set(k,g.vertices.length);g.vertices.push(vertices[k])}
        g.index.push(g.map.get(k))
      }
    }
    list.push(...groups.values())
  }
  return list
}
class Solid{
  constructor(){this.kind=1;this.hub=[0,0];this.vertices=[];this.index=[]}
  add(geometry,color,matrix){
    const g=geometry.applyMatrix4(matrix),{position,normal}=g.attributes,start=this.vertices.length
    for(let i=0;i<position.count;i++)this.vertices.push({
      p:[position.getX(i),position.getY(i),position.getZ(i)],n:[normal.getX(i),normal.getY(i),normal.getZ(i)],c:rgb(color)})
    for(const i of g.index.array)this.index.push(start+i)
  }
  oval(color,x,y,z,w,h,d,angle=0){
    this.add(new T.SphereGeometry(1,12,8),color,new T.Matrix4().compose(new T.Vector3(x,y,z),
      new T.Quaternion().setFromEuler(new T.Euler(angle,0,0)),new T.Vector3(w,h,d)))
  }
  rod(color,a,b,r,end=r){
    const from=new T.Vector3(...a),way=new T.Vector3(...b).sub(from),length=way.length()
    this.add(new T.CylinderGeometry(end,r,length,8,1,true),color,new T.Matrix4().compose(from.addScaledVector(way,.5),
      new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),way.normalize()),new T.Vector3(1,1,1)))
  }
  box(color,x,y,z,w,h,d){this.add(new T.BoxGeometry(w,h,d),color,new T.Matrix4().makeTranslation(x,y,z))}
}
function rider(card,{jacket,trousers,helmet,skin}){
  const cloth=new Solid(),head=new Solid(),{asiento:[saddle,sz],manillar:[bar,barZ,hx],pies:[peg,pegZ,px]}=card.montura
  const hip=saddle+.082,shoulder=hip+.46,lean=.131,back=sz-lean,headY=shoulder+.183,headZ=back-.065
  cloth.oval(trousers,0,hip,sz,.172,.112,.155)
  cloth.oval(jacket,0,(hip+shoulder)/2,sz-lean*.5,.192,.293,.143,-Math.atan2(lean,shoulder-hip))
  cloth.oval(jacket,0,shoulder-.045,back,.21,.128,.131)
  cloth.rod(skin,[0,shoulder-.04,back],[0,headY-.05,headZ],.068)
  head.oval(helmet,0,headY+.03,headZ+.01,.134,.158,.152)
  head.oval(0x14171b,0,headY+.022,headZ-.052,.12,.07,.112)
  head.oval(helmet,0,headY-.07,headZ-.058,.118,.05,.105)
  for(const s of [-1,1]){
    const elbow=[s*(hx-.002),shoulder-.218,back-.084],hand=[s*hx,bar,barZ]
    cloth.rod(jacket,[s*.16,shoulder-.033,back],elbow,.08,.058)
    cloth.oval(jacket,...elbow,.06,.064,.058)
    cloth.rod(jacket,elbow,hand,.059,.039)
    cloth.oval(0x202226,...hand,.047,.044,.057)
    const foot=[s*(px+.03),peg+.115,pegZ+.03],knee=[s*(px+.045),(hip+foot[1])/2+.06,(sz+foot[2])/2-.2]
    cloth.rod(trousers,[s*.108,hip,sz],knee,.096,.075)
    cloth.oval(trousers,...knee,.076,.077,.076)
    cloth.rod(trousers,knee,foot,.074,.053)
    cloth.oval(0x1d1d20,foot[0],foot[1]-.024,foot[2]-.063,.062,.056,.134)
  }
  return [cloth,head]
}
// Cajón naranja sobre la parrilla, con ribetes negros y dos bandas reflectivas.
function box(card){
  const k=.86,[rack,z]=card.montura.parrilla,cy=rack+.012+.2485*k,cz=z+.06,shell=new Solid(),trim=new Solid()
  shell.box(0xff5a14,0,cy,cz,.479*k,.497*k,.412*k)
  for(const s of [-1,1]){
    trim.box(0x1d1d25,0,cy+s*.24*k,cz,.49*k,.028*k,.425*k)
    trim.box(0xd6dcde,0,cy+s*.192*k,cz,.482*k,.025*k,.418*k)
    for(const e of [-1,1])trim.box(0x1d1d25,s*.233*k,cy,cz+e*.203*k,.018*k,.481*k,.015*k)
  }
  // Las piezas rectas no se simplifican.
  shell.exact=trim.exact=true
  return [shell,trim]
}
