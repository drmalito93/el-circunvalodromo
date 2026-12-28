import * as T from 'three'

// Colours also select a finish in Village. Each elevation uses the same
// local axes as the foundation and its approach in marisel.js.
export const gateBoard=0x613928,thatch=0x837054,terracotta=0x90412d,weatheredTile=0x74564a
export const panes=0x293f47
const walnut=0x513425, pine=0x65452e, oak=0x816046, dark=0x382119
const zinc=0x595b53, iron=0x272621, edge=0x4d3023, stone=0x696256
const blue=0x476267,cream=0xe1dfc7
const plaster=[0xd5cfaf,0xcbccbf,0xd4c0a3,0xb9c7c4,0xe8dfce,0xbdc7a6]

export function axes(m,p){
  const at=(x,y,z)=>new T.Vector3(p.x+p.cos*x-p.sin*z,p.y+y,p.z+p.sin*x+p.cos*z)
  const box=(x,y,z,dx,dy,dz,c)=>m.box(at(x,y,z),dx,dy,dz,p.heading,c)
  function beam(a,b,w,h,c){m.beam(at(...a),at(...b),w,h,c)}
  function face(a,b,c,d,material){m.face(at(...a),at(...b),at(...c),d?at(...d):null,material)}
  return {at,box,beam,face}
}

// Ridge parallel to the long wall. The width of each hip, asymmetric
// overhang over the porch, ridge cap and rafters change by house type.
function covering(p,g,finish,porch){
  const {face,beam,box}=g
  const {a,b,h,rise,hip}=p
  const heavy=finish===thatch
  const roof=a+(heavy?.71:.58),back=-b-.58,front=b+.62+porch
  const inset=roof-hip,peak=h+rise,mid=porch*.34
  const ridge=[-inset,peak,mid],right=[inset,peak,mid]
  for(const z of [back,front]){
    const f=[-roof,h,z],s=[roof,h,z]
    face(f,s,right,ridge,finish)
    beam(f,s,.17,heavy?.33:.15,heavy?thatch:walnut)
    if(!p.barn){
      box(0,h+.025,z+Math.sign(z)*.109,2*roof+.15,.086,.128,zinc)
      box(0,h-.097,z-Math.sign(z)*.04,roof*2,.056,.073,dark)
    }
    const supports=Math.floor(2*roof/.64)
    for(let i=0;i<supports;i++){
      const x=roof*((i+.5)*2/supports-1)
      const foot=z-Math.sign(z)*.14
      const length=.53
      beam([x,h-.11,foot],[x,h-.11+length*rise/Math.abs(z-mid),foot-Math.sign(z)*length],.086,.096,edge)
    }
  }
  for(const k of [-1,1]){
    const u=[roof*k,h,back],v=[roof*k,h,front],top=[inset*k,peak,mid]
    face(u,v,top,null,finish)
    beam(u,v,.155,.187,walnut)
    beam(u,top,heavy?.19:.126,.112,heavy?thatch:edge)
    beam(v,top,heavy?.19:.126,.112,heavy?thatch:edge)
    if(hip<1.04){
      // A shuttered opening high in the narrow gable.
      const z=mid+(p.seed-.5)*.8,x=roof-hip*.28
      box(k*x,h+.74,z,.14,.95,.76,dark)
      box(k*(x+.08),h+.74,z,.045,.72,.54,0x151514)
      for(const d of [-.15,0,.15])box(k*(x+.11),h+.74,z+d,.035,.78,.056,oak)
    }
  }
  box(0,h-.044,(back+front)/2,roof*2-.07,.09,front-back-.08,walnut)
  box(0,peak+.036,mid,2*inset+.23,heavy?.31:.138,heavy?.42:.204,heavy?thatch:finish)
  if(heavy){
    for(let i=-Math.floor(inset);i<=Math.floor(inset);i++){
      beam([i,peak+.22,mid+.06],[i,peak-.55,mid-.46],.054,.058,oak)
      beam([i,peak+.24,mid-.06],[i,peak-.53,mid+.46],.054,.058,oak)
    }
  }
}

// A frame can face the yard, either end of the house, or the orchard.
function joinery(g,p,trim){
  const {box}=g
  return function window(wall,u,y,width,height,shutters=false){
    const front=wall===0||wall===2
    const k=wall===2||wall===-1?-1:1
    const f=(x,v,z,a,h,b,c)=>front?
      box(u+x,y+v,k*(p.b+z),a,h,b,c):
      box(k*(p.a+z),y+v,u+x,b,h,a,c)
    const w=width*.5,h=height*.5
    f(0,0,.046,width+.18,height+.174,.124,trim)
    f(0,0,.117,width+.03,height+.044,.048,0x302a20)
    f(0,0,.143,width-.086,height-.09,.019,panes)
    const white=p.kind==='timber'?0xbfad86:cream
    for(const a of [-1,1]){
      f(0,a*h,.158,width+.12,.071,.074,white)
      f(a*w,0,.158,.068,height+.046,.074,white)
    }
    f(0,.145*height,.157,width,.05,.058,white)
    f(0,0,.169,.054,height,.071,white)
    if(width>1.41){
      for(const a of [-1,1])f(a*w*.49,0,.151,.04,height,.044,white)
    }
    f(0,-h-.079,.138,width+.32,.105,.311,0xbdb6a0)
    f(0,h+.12,.108,width+.29,.091,.18,trim)
    if(!shutters)return
    for(const a of [-1,1]){
      const x=a*(w+.136+width*.163)
      f(x,0,.069,width*.32,height+.112,.069,trim)
      for(const v of [-h*.69,h*.69]){
        f(x,v,.115,width*.31,.076,.034,0x473d2d)
        f(x-a*width*.096,v,.143,.149,.04,.027,iron)
      }
    }
  }
}

function porch(p,g,trim,depth,foot){
  const {box,beam}=g
  const a=p.a+.06,z=p.b+depth-.06,h=p.h-.076
  const enclosed=p.kind==='glazed'
  box(0,foot*.5-.225,p.b+depth*.5,2*a,foot+.45,depth+.19,stone)
  box(0,foot+.028,p.b+depth*.5,2*a+.11,.108,depth+.19,oak)
  box(0,h-.113,z,2*a+.32,.202,.187,walnut)
  for(const k of [-1,1]){
    const bays=[.85,a*.57,a-.092]
    for(const position of bays){
      const x=k*position
      box(x,(h+foot)*.5,z,.137,h-foot,.134,trim)
      for(const dy of [.18,.29,h-foot-.28])box(x,h-dy,z,.212,.099,.206,trim)
      if(!enclosed){
        for(const sign of [-1,1]){
          if(Math.abs(x+sign*.49)>a+.05)continue
          beam([x,h-.714,z],[x+sign*.552,h-.125,z],.085,.102,pine)
        }
      }
    }
    const width=a-.86,x=k*(a+.85)*.5
    box(x,foot+.955,z,width,.092,.146,trim)
    box(x,foot+.16,z,width,.093,.127,walnut)
    const n=Math.floor(width/.154)
    for(let i=0;i<n;i++){
      const u=k*(.85+width*(i+.5)/n)
      box(u,foot+.557,z,.107,.743,.048,i%7?trim:walnut)
      if(!enclosed)box(u,foot+.614,z+.014,.137,.157,.046,trim)
    }
    box(a*k,foot+.971,p.b+depth/2,.132,.122,depth,pine)
    if(enclosed){
      const wh=h-foot-1.08
      box(x,foot+1+wh*.5,z-.089,width,wh,.069,panes)
      const panesAcross=Math.ceil(width/.61)
      for(let j=1;j<panesAcross;j++){
        box(k*(.85+j*width/panesAcross),foot+1+wh*.5,z-.024,.053,wh,.063,trim)
      }
      box(x,h-.63,z-.021,width,.058,.068,cream)
      box(k*a,foot+1+wh*.5,p.b+depth*.5,.073,wh,depth,panes)
    }
  }
}

function hearth(p,g){
  const {box}=g
  const top=p.h+p.rise+.49
  const x=p.a*(p.seed>.47?-.47:.38)
  const z=-.82
  box(x,top-1.46,z,.6,2.92,.56,0xa18573)
  box(x,top-.16,z,.72,.146,.676,0x783c23)
  box(x,top+.011,z,.643,.19,.61,0x814733)
  box(x,top+.153,z,.81,.091,.753,0x3c3029)
  box(x,top+.219,z,.372,.099,.366,0x251e19)
  p.chimney=g.at(x,top+.24,z)
}

function farmhouse(p,g){
  const {a,b,h,seed,kind}=p
  const {box,beam}=g
  const timber=kind==='timber'||kind==='gallery'&&seed<.52
  const finish=timber?walnut:plaster[Math.min(5,Math.floor(seed*6))]
  const roof=timber?(seed<.27?thatch:0x5f5a53):kind==='dairy'||seed<.38?terracotta:weatheredTile
  const trim=kind==='glazed'?blue:timber?oak:seed>.6?0x456655:seed>.27?0x643329:0x384f45
  const canopy=['glazed','gallery','timber'].includes(kind)?1.37:0
  const foot=.41+seed*.29
  box(0,foot*.5-.54,0,2*a+.18,foot+1.08,2*b+.18,stone)
  box(0,(h+foot)/2,0,2*a,h-foot,2*b,finish)
  box(0,foot+.072,0,2*a+.13,.116,2*b+.13,timber?dark:0x9a8d7a)
  box(0,h-.16,0,2*a+.18,.135,2*b+.15,timber?pine:0xd9d3bd)
  if(timber){
    // Projecting log ends and the last two courses below the eaves.
    for(const k of [-1,1])for(const side of [-1,1]){
      for(let y=foot+.093,i=0;y<h;y+=.205,i++){
        const across=(i&1)===1
        box(k*a,y,side*b,across?.33:.195,.19,across?.195:.34,i%3?pine:edge)
      }
    }
  }
  covering(p,g,roof,canopy)
  hearth(p,g)
  const open=joinery(g,p,trim)
  for(const k of [-1,1]){
    const broad=kind==='lime'||kind==='glazed'
    const y=foot+(timber?1.38:1.42),height=broad?1.36:1.22
    const width=timber?.96:broad?1.57:1.23
    open(0,k*a*.59,y,width,height,!canopy||kind==='gallery')
    open(2,k*a*.59,y,width*.91,height,false)
    const pair=kind!=='timber'&&kind!=='dairy'
    if(pair)for(const side of [-1,1])open(k,side*b*.437,y,width*.84,height,kind==='lime')
    else open(k,0,y,width,height,true)
    box(k*(a+.15),(h-.09)/2,b-.18,.098,h-.09,.106,zinc)
    beam([k*(a+.15),h-.37,b-.18],[k*(a+.15),h-.03,b+.56],.09,.092,zinc)
    beam([k*(a+.15),.198,b-.18],[k*(a+.15),.064,b+.16],.102,.1,zinc)
  }
  box(0,foot+1.079,b+.051,1.31,2.23,.126,trim)
  box(0,foot+1.038,b+.126,1.04,2.08,.109,gateBoard)
  box(0,foot+1.582,b+.191,.768,.656,.049,panes)
  box(0,foot+1.582,b+.224,.059,.663,.048,trim)
  box(.364,foot+.981,b+.244,.157,.042,.062,iron)
  if(canopy)porch(p,g,trim,canopy,foot)
  else{
    const y=foot+2.32
    beam([-1.12,y+.33,b],[1.12,y+.33,b],.16,.124,walnut)
    g.face([-1.21,y,b+.96],[1.21,y,b+.96],[1.21,y+.39,b],[-1.21,y+.39,b],roof)
    for(const k of [-1,1])beam([k*.92,y-.48,b],[k*.92,y,b+.88],.083,.095,edge)
  }
  for(let i=0;i<3;i++){
    const height=foot*(3-i)/3
    box(0,(height-.18)*.5,b+canopy+.297*i+.192,1.63+i*.13,height+.18,.398,0x756f61)
  }
}

function stable(p,g){
  const {a,b,h,kind}=p
  const {box,beam}=g
  const little=kind==='loft'
  const straw=little||p.seed<.19
  const wood=p.seed>.48?0x644231:walnut
  box(0,-.52,0,2*a+.13,1.41,2*b+.13,stone)
  box(0,h/2+.065,0,2*a,h-.13,2*b,wood)
  covering(p,g,straw?thatch:p.seed>.64?0x595049:weatheredTile,0)
  const width=little?.94:1.66,high=h-.32
  box(0,high*.5+.115,b+.049,width*2+.24,high,.124,dark)
  for(const k of [-1,1]){
    const x=k*width*.5
    box(x,high*.5+.119,b+.116,width-.036,high-.13,.094,gateBoard)
    beam([k*.084,.31,b+.2],[k*(width-.12),high-.19,b+.2],.085,.117,oak)
    for(const y of [.44,high-.29]){
      box(x,y,b+.199,width-.09,.129,.054,pine)
      box(k*width*.81,y,b+.261,width*.43,.049,.048,iron)
    }
    box(k*(width+.102),h*.5,b+.104,.216,h,.231,walnut)
    for(const z of [-b,-b*.52,0,b*.52,b])box(k*a,h*.5,z,.199,h,.219,pine)
    beam([k*(a+.085),.32,-b+.08],[k*(a+.085),h-.17,-.14],.11,.12,edge)
    beam([k*(a+.085),.32,b-.08],[k*(a+.085),h-.17,.14],.116,.13,edge)
    if(!little){
      const u=(a+width)*.5
      box(k*u,1.83,b+.069,1.16,.736,.094,pine)
      box(k*u,1.83,b+.135,.98,.568,.064,0x171815)
      for(const j of [-.24,0,.24])box(k*u+j,1.83,b+.198,.047,.571,.093,oak)
      if(kind==='stable'){
        box(k*(a-1.1),1.25,b+.122,1.386,2.32,.142,gateBoard)
        box(k*(a-1.1),1.36,b+.231,1.44,.119,.119,oak)
        box(k*a,h*.5,b+.05,.24,h,.21,edge)
      }
    }
  }
  box(0,h-.17,b+.112,width*2+.54,.257,.244,pine)
}

export function countryHouse(w,p){
  const g=axes(w.details,p)
  if(p.barn)stable(p,g)
  else farmhouse(p,g)
}
