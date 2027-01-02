// The trees of the sabana and of its eastern hills. The library of the
// original stages has spruce, birch and a stand of hazel. What grows along
// these roads is eucalyptus, with its crown in hanging tufts high above a
// pale stem; acacia, dark and uneven; urapan, a dense dome; and cypress.
//
// Each crown is a set of leafy tufts at the end of real boughs. The light
// that reaches every tuft is baked in its vertices: bright on top, dark
// underneath and towards the stem. All the leaves share one small sheet.
import * as T from 'three'
import {canvas,clamp,geometry,mix,random,TAU} from '../world/core.js'
import {pocket} from '../phone.js'

// Slots of the tree library, see looks() below.
export const EUCALYPTUS=8,GUM=10,CYPRESS=9,OPEN=13,SHRUB=7,THICKET=14
const N=512

// --- Leaves -----------------------------------------------------------------

function blade(c,x,y,a,length,width,bow,tone){
  const s=Math.sin(a),k=Math.cos(a),u=x+s*length,v=y-k*length
  const px=k*width*.5,py=s*width*.5,mx=(x+u)/2+k*bow,my=(y+v)/2+s*bow
  c.fillStyle=`rgb(${tone.map(t=>Math.round(clamp(t,0,255))).join()})`
  c.beginPath();c.moveTo(x,y)
  c.quadraticCurveTo(mx-px*2,my-py*2,u,v)
  c.quadraticCurveTo(mx+px*2,my+py*2,x,y)
  c.fill()
}
function stem(c,a,b,w){
  c.strokeStyle='#5d4f3d';c.lineWidth=w;c.lineCap='round'
  c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke()
}
// Grey enough for the pigment of each tree to tint it. Light comes from above.
const shade=(l,hue)=>[l*hue[0],l*hue[1],l*hue[2]]

/** One spray in a cell of N by N, stem at the bottom centre. */
function spray(c,r,kind){
  const list=[]
  const hue=[[.9,1,.95],[.95,1,.84],[.9,1,.82],[.97,1,.84]][kind]
  const twigs=[11,15,13,14][kind]
  for(let i=0;i<twigs;i++){
    const f=(i+r())/twigs,side=i%2?1:-1
    const y=N*(.97-.72*f),x=N/2+(r()-.5)*26
    const reach=N*(.19+.27*Math.sin(Math.PI*clamp(.18+.74*f,0,1)))*(.6+.55*r())
    const a=side*(1.25-.95*f)+(r()-.5)*.5
    const u=x+Math.sin(a)*reach,v=y-Math.cos(a)*reach*.72
    stem(c,[N/2+(x-N/2)*.3,Math.min(N-2,y+18)],[mix(x,u,.9),mix(y,v,.9)],kind?2.2:2.8)
    const n=[22,34,26,30][kind]
    for(let j=0;j<n;j++){
      const t=.12+.88*(j+r())/n,bx=mix(x,u,t)+(r()-.5)*15,by=mix(y,v,t)+(r()-.5)*15
      const depth=r()
      // Leaves drawn last lie on top and catch the light.
      const lum=(70+104*depth+34*(1-by/N))*(r()<.07?1.25:1)
      list.push([depth,bx,by,lum,a])
    }
  }
  list.sort((a,b)=>a[0]-b[0])
  for(const [,x,y,lum,a] of list){
    const tone=shade(lum,hue)
    if(kind===0){
      // Sickle leaves hang from the twig whatever its direction.
      const down=Math.PI+(r()-.5)*1.15
      blade(c,x,y,down,40+30*r(),8+4*r(),(r()-.5)*16,tone)
    }else if(kind===1){
      // Feathers of an acacia: a soft plume of short strokes.
      const b=a+(r()-.5)*2.2,l=22+14*r()
      for(let k=0;k<7;k++){
        const t=k/7,px=x+Math.sin(b)*l*t,py=y-Math.cos(b)*l*t
        for(const s of [-1,1])blade(c,px,py,b+s*(1.05-.3*t),11*(1-.55*t),3,0,tone)
      }
    }else if(kind===2){
      // Five leaflets in a hand.
      const b=a+(r()-.5)*2.4
      for(let k=-1;k<=1;k++)blade(c,x,y,b+k*.72,(k?17:23)*(.8+.4*r()),8.5+2*r(),0,shade(lum*(1-.09*Math.abs(k)),hue))
    }else blade(c,x,y,a+(r()-.5)*3,15+10*r(),10+3*r(),0,tone)
  }
}

let sheet
/** Four columns by two rows. Column: eucalyptus, acacia, urapan, oak.
 * Photographed leaves (tools/circunvalar/hojas.py); a phone draws a smaller
 * sheet of its own, which takes a quarter of the memory and no download. */
export function leafSheet(w){
  if(!pocket)return w.texture('/ground/hojas.webp')
  if(!sheet){
    const r=random(40417),scale=pocket?.5:1
    sheet=canvas(4*N*scale,2*N*scale,c=>{
      c.scale(scale,scale)
      for(let v=0;v<2;v++)for(let u=0;u<4;u++){
        c.save();c.translate(u*N,v*N);c.beginPath();c.rect(3,3,N-6,N-6);c.clip()
        spray(c,r,u);c.restore()
      }
    },false).image
  }
  const map=new T.CanvasTexture(sheet)
  map.colorSpace=T.SRGBColorSpace
  return map
}

/** Leaves with gaps between them that repeat in every direction: red is how
 * covered a place is, green how bright its leaf. Both average one half, so the
 * pattern fades out by itself with distance. */
let clutter
export function leafClutter(){
  if(clutter)return clutter
  const n=pocket?128:256,r=random(70411),cover=new Float32Array(n*n),light=new Float32Array(n*n).fill(.3)
  for(let i=0;i<620;i++){
    const x=r()*n,y=r()*n,a=r()*TAU,long=n*(.022+.022*r()),wide=long*(.34+.2*r()),depth=i/620,tone=.25+.5*depth+.3*(r()-.5)
    const c=Math.cos(a),s=Math.sin(a),m=Math.ceil(long)
    for(let v=-m;v<=m;v++)for(let u=-m;u<=m;u++){
      const d=((u*c+v*s)/long)**2+((v*c-u*s)/wide)**2
      if(d>1)continue
      const k=(Math.floor(y+v)+n)%n*n+(Math.floor(x+u)+n)%n
      cover[k]=1;light[k]=tone*(1-.25*d)
    }
  }
  const mean=a=>a.reduce((s,v)=>s+v,0)/a.length,half=[mean(cover),mean(light)]
  const data=new Uint8Array(n*n*4)
  for(let k=0;k<n*n;k++)data.set([cover[k]-half[0],light[k]-half[1],0,.5].map(v=>255*clamp(v+.5,0,1)),4*k)
  clutter=new T.DataTexture(data,n,n)
  clutter.wrapS=clutter.wrapT=T.RepeatWrapping
  clutter.minFilter=T.LinearMipmapLinearFilter;clutter.magFilter=T.LinearFilter
  clutter.generateMipmaps=true;clutter.needsUpdate=true
  return clutter
}

// --- Shapes -----------------------------------------------------------------

const V=T.Vector3
/** Tufts [x, y, z, radius, height] in fractions of the height of the tree. */
const shapes={
  // Tall clear stem, ragged tufts with the sky between them.
  gum(r,top){
    const out=[],n=11
    for(let i=0;i<n;i++){
      const f=(i+.6*r())/n,y=mix(.42,.93,f),a=i*2.4+r()*1.1
      const reach=(.3-.17*f)*(.3+.95*r())*top
      out.push([Math.cos(a)*reach,y+(r()-.5)*.05,Math.sin(a)*reach,.058+.05*r(),.06+.04*r()])
    }
    return out
  },
  // Leafy pads at the ends of a few rising boughs, with the sky between them.
  // No two reach as far, so the outline is never an egg.
  dome(r,spread,foot,rough=.5,flat=.75){
    const out=[],boughs=7
    for(let b=0;b<boughs;b++){
      const a=b*2.4+r()*.9,level=(b+.3+.5*r())/boughs,far=(1-.55*level*level)*(1-rough*.5*r())
      const pads=b<4?4:3
      for(let i=0;i<pads;i++){
        const t=(i+1)/pads,size=.048+.05*r(),turn=a+(r()-.5)*1.3*t
        const reach=(spread-size)*far*(.42+.58*t)
        const y=mix(foot+.1,.8,level)+.16*t*(.4+.9*r())
        out.push([Math.cos(turn)*reach,Math.min(y,1-size*flat),Math.sin(turn)*reach,size*1.25,size*flat])
      }
    }
    out.push([.03*(r()-.5),.9,.03*(r()-.5),.1,.08])
    return out
  },
  // A thicket: leaves from the ground up, in lumps of uneven height, and a few
  // shoots that stand out of it.
  thicket(r,spread,lumps=8){
    const out=[],heart=r()*TAU
    for(let b=0;b<lumps;b++){
      const a=b*2.4+r()*1.2,far=spread*(.25+.75*Math.sqrt((b+.5)/lumps))*(.75+.3*Math.cos(a-heart))
      const top=(.5+.45*r())*(1-.45*(far/spread)**2)
      for(let y=.1;y<top;y+=.19)out.push([Math.cos(a)*far*(1-.3*y),y,Math.sin(a)*far*(1-.3*y),spread*(.3+.1*r()),.16])
    }
    for(let i=0;i<4;i++){
      const a=r()*TAU,far=spread*.6*r()
      out.push([Math.cos(a)*far,.84+.08*r(),Math.sin(a)*far,.1+.05*r(),.1])
    }
    return out
  }
}

/** `aspect` is the width the placement of the trees reserves for this slot, `fill` how much of it the crown takes. */
function tree({seed,aspect,cell,tufts,bare,thick,cards=20,size=1.5,hang=0,lean=.03,pale=1,inner=.6,twiggy=false}){
  const r=random(seed)
  const wood={pos:[],uv:[],col:[],idx:[]},crown={pos:[],uv:[],col:[],idx:[]}
  const list=tufts(r),dx=(r()-.5)*lean*2,dz=(r()-.5)*lean*2
  const axis=t=>new V(dx*t*t+Math.sin(7*t)*lean*.14,t,dz*t*t)
  function limb(a,b,base,end,n,lit,top){
    const q=wood.pos.length/3,d=b.clone().sub(a).normalize()
    const right=new V().crossVectors(d,Math.abs(d.y)>.94?new V(0,0,1):new V(0,1,0)).normalize()
    const front=new V().crossVectors(d,right)
    for(let i=0;i<=n;i++){
      const w=TAU*i/n,s=right.clone().multiplyScalar(Math.cos(w)).addScaledVector(front,Math.sin(w))
      for(const [p,k,l] of [[a,base,lit],[b,end,top]]){
        wood.pos.push(...p.clone().addScaledVector(s,k).toArray())
        wood.uv.push(i/n,p.y*7);wood.col.push(l,l,l)
      }
      if(i){const j=q+2*i;wood.idx.push(j-2,j,j-1,j-1,j,j+1)}
    }
  }
  const levels=[-.05,.03,.2,.4,.6,.8,.95].map(t=>[t,thick*(t<0?1.7:t<.1?1.15:1)*(1.02-.9*Math.max(0,t))])
  for(let i=1;i<levels.length;i++){
    const [t,w]=levels[i],[u,v]=levels[i-1]
    limb(axis(u),axis(t),v,w,twiggy?4:7,pale*(t>bare+.15?.55:.95),pale*(t>bare?.5:.95))
  }
  const radius=Math.max(...list.map(([x,,z])=>Math.hypot(x,z)))
  for(const [x,y,z,rad,tall] of list){
    const at=axis(y).add(new V(x,0,z)),reach=Math.hypot(x,z)
    const fork=axis(Math.max(bare*(.9+.4*r()),y-reach*(.75+.4*r())-.03)),elbow=fork.clone().lerp(at,.5)
    elbow.y-=reach*.09
    if(twiggy)limb(fork,at,thick*.42,thick*.1,3,pale*.6,pale*.5)
    else{
      limb(fork,elbow,thick*.42,thick*.26,4,pale*.62,pale*.56)
      limb(elbow,at,thick*.26,thick*.08,3,pale*.56,pale*.5)
    }
    // The whole tuft is lighter or darker: nearer the top, and out of the shade of the rest.
    const open=clamp(.34+.5*(y-bare)/(1-bare)+.3*reach/Math.max(.01,radius),0,1)
    const own=(.64+.5*open)*(.86+.28*r())
    for(let i=0;i<cards;i++){
      // Even directions over the sphere, with the leaves facing out and up.
      const h=1-2*(i+.5)/cards,w=i*2.39996+r()*.7,k=Math.sqrt(1-h*h)
      const out=new V(k*Math.cos(w),h,k*Math.sin(w)),deep=.45+.55*Math.sqrt(r())
      const mid=at.clone().add(new V(out.x*rad*deep,out.y*tall*deep,out.z*rad*deep))
      const up=out.clone().multiplyScalar(.9).add(new V(0,hang?-.1:.55,0))
        .add(new V(r()-.5,r()-.5,r()-.5).multiplyScalar(.9)).normalize()
      if(hang)up.set(up.x*.5,1,up.z*.5).normalize()
      const side=new V().crossVectors(up,new V(r()-.5,r()-.5,r()-.5)).normalize()
      const s=rad*size*(.72+.5*r()),q=crown.pos.length/3
      const col=Math.floor(4*0+cell),row=Math.floor(r()*2),flip=r()<.5?-1:1
      for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
        const p=mid.clone().addScaledVector(side,a*s*.5).addScaledVector(up,b*s*.5)
        crown.pos.push(...p.toArray())
        crown.uv.push((col+.5+a*flip*.49)/4,(row+.5+b*.49)/2)
        const g=clamp(.5+.5*(p.y-at.y)/(tall*1.15),0,1),e=clamp(p.distanceTo(at)/(rad*1.3),0,1)
        const l=own*(inner+(1-inner)*(.72*g+.28*e))*1.3
        crown.col.push(l,l,l)
      }
      crown.idx.push(q,q+1,q+2,q,q+2,q+3)
    }
  }
  const mesh=({pos,uv,col,idx})=>geometry(pos,idx,col,uv)
  const shape={aspect,wood:mesh(wood),crown:mesh(crown),layered:true,atlas:2}
  let foot=1;for(let i=1;i<crown.pos.length;i+=3)foot=Math.min(foot,crown.pos[i])
  shape.foot=foot
  return shape
}

/** Fits the crown inside the width its slot has on the sheet. */
function fitted(shape){
  let reach=0
  for(const g of [shape.crown,shape.wood]){
    const p=g.attributes.position
    for(let i=0;i<p.count;i++)reach=Math.max(reach,Math.hypot(p.getX(i),p.getZ(i)))
  }
  const k=Math.min(1,shape.aspect*.49/reach)
  if(k<1)for(const g of [shape.crown,shape.wood]){g.scale(k,1,k);g.computeBoundingSphere()}
  return shape
}

let library
/** Replaces the species that do not grow here. Same slots, same reserved width, so no tree moves. */
export function andeanTrees(models){
  if(!library)library={
    4:fitted(tree({seed:411,aspect:1.18,cell:1,bare:.27,thick:.013,cards:13,size:1.5,lean:.07,
      tufts:r=>shapes.dome(r,.53,.27,.9,.6)})),
    6:fitted(tree({seed:6023,aspect:.95,cell:2,bare:.24,thick:.0125,cards:13,size:1.5,
      tufts:r=>shapes.dome(r,.42,.22,.5)})),
    11:fitted(tree({seed:1107,aspect:1.25,cell:3,bare:.1,thick:.012,cards:13,size:1.5,lean:.05,
      tufts:r=>shapes.dome(r,.53,.07,.8)})),
    12:fitted(tree({seed:1213,aspect:.66,cell:1,bare:.27,thick:.0115,cards:13,size:1.5,
      tufts:r=>shapes.dome(r,.34,.25,.8,.8)})),
    [EUCALYPTUS]:fitted(tree({seed:811,aspect:.66,cell:0,bare:.38,thick:.0095,cards:13,size:1.8,hang:1,lean:.04,pale:1.9,inner:.42,
      tufts:r=>shapes.gum(r,1)})),
    [GUM]:fitted(tree({seed:1021,aspect:.56,cell:0,bare:.34,thick:.0085,cards:13,size:1.7,hang:1,lean:.025,pale:1.8,inner:.42,
      tufts:r=>shapes.gum(r,.8)})),
    [SHRUB]:fitted(tree({seed:719,aspect:models[SHRUB].aspect,cell:3,bare:.04,thick:.01,cards:12,size:1.15,inner:.5,twiggy:true,
      tufts:r=>shapes.thicket(r,models[SHRUB].aspect*.4)})),
    [THICKET]:fitted(tree({seed:1423,aspect:models[THICKET].aspect,cell:2,bare:.04,thick:.01,cards:12,size:1.15,inner:.5,twiggy:true,
      tufts:r=>shapes.thicket(r,models[THICKET].aspect*.4,9)}))
  }
  return models.map((m,i)=>library[i]||m)
}

// Width at root, lower boughs, crown and tip, in fractions of the cell.
// Measured on the geometry from the widest of its views.
export function envelope(shape){
  const at=[-.12,.2,.6,1.075],w=[.12,.12,.12,.12]
  for(const g of [shape.crown,shape.wood]){
    const p=g.attributes.position
    for(let i=0;i<p.count;i++){
      const y=p.getY(i),x=Math.hypot(p.getX(i),p.getZ(i))/shape.aspect*2+.05
      for(let k=0;k<3;k++)if(y>=at[k]-.02&&y<=at[k+1]+.02){w[k]=Math.max(w[k],Math.min(1,x));w[k+1]=Math.max(w[k+1],Math.min(1,x))}
    }
  }
  return new T.Vector4(...w)
}

/** The species drawn for a tree of the survey. `pick` is steady for each place and `stand` for each grove. */
export function looks(kind,h,pick,stand,street){
  if(kind<3)return pick<.25+.5*stand?CYPRESS:kind
  if(kind===4||kind===6||kind===12){
    if(!street&&h>11&&pick<.2+.7*stand)return pick*7%1<.5?EUCALYPTUS:GUM
  }
  return kind
}
