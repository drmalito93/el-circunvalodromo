import * as T from 'three'
import {canvasMap} from '../dacia1300/cabParts.js'

// The wall of a bus: one sheet that runs from the middle of the nose, round the
// corner, along the side and into the tail. The bodies of tools/carros/modelar
// are drawn over the same plan, so whatever is painted here falls into place.
// x runs back from the front axle and u round the plan from the nose.
const {PI,sin,cos,abs,min,max,atan2}=Math
export const ease=t=>{t=min(1,max(0,t));return t*t*(3-2*t)}
const chain=(...p)=>v=>{
  if(v<=p[0][0])return p[0][1]
  for(let i=1;i<p.length;i++)if(v<=p[i][0]){const [a,b]=[p[i-1],p[i]];return a[1]+(b[1]-a[1])*(v-a[0])/(b[0]-a[0])}
  return p.at(-1)[1]
}
const COUNT=2000
function quarter(a,wide,n,flip){
  // Both ends of the arc run off fast, so the steps are close together there.
  const at=[0]
  let old=null
  for(let i=0;i<=COUNT;i++){
    const t=(i/COUNT)**3,q=PI/2*t/(t+(1-i/COUNT)**3),p=[a*cos(q)**(2/n),wide*sin(q)**(2/n)]
    if(old)at.push(at.at(-1)+Math.hypot(p[0]-old[0],p[1]-old[1]))
    old=p
  }
  // From the middle of the face to the side, or back.
  return q=>{const r=Math.cbrt(max(0,q)/max(1e-300,PI/2-q)),k=min(COUNT,r<1e60?r/(1+r)*COUNT:COUNT),i=min(COUNT-1,Math.floor(k)),v=at[i]+(at[i+1]-at[i])*(k-i);return flip?at[COUNT]-v:v}
}
/** One line of heavy letters, stretched to a box about (u, y) on the strip. */
export const figures=(c,side,text,u,y,tall,wide,fill,edge)=>{
  c.save();c.translate(u,y);c.scale(side?-1:1,-1);c.font='900 100px "Arial Black",Arial,sans-serif';c.textAlign='left';c.textBaseline='alphabetic'
  const m=c.measureText(text),w=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,h=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent
  c.scale(wide/w,tall/h);c.translate(m.actualBoundingBoxLeft-w/2,m.actualBoundingBoxAscent-h/2)
  if(edge){c.strokeStyle=edge;c.lineWidth=9;c.lineJoin='round';c.strokeText(text,0,0)}
  c.fillStyle=fill;c.fillText(text,0,0);c.restore()
}
const GUTTER=.004
/** HALF is half the wheelbase; XF, XR and WIDE the ends and the half width; AF,
 * NF, AR and NR the depth and the squareness of the corners in front and behind.
 * rake, lean and narrow are [height, value] lists, bulge swells the nose, and
 * LOW and TALL say which part of the height goes on the drawing, and BOW where
 * the nose begins to lean back. */
export function busWall({HALF,XF,XR,WIDE,AF,NF,AR,NR,LOW,TALL,bulge,BOW=.75,...plan}){
  const rake=chain(...plan.rake),lean=chain(...plan.lean),narrow=chain(...plan.narrow)
  const nose=quarter(AF,WIDE,NF),tail=quarter(AR,WIDE,NR,true)
  const U0=nose(PI/2),U1=U0+XR-AR-XF-AF,END=U1+tail(0),FOLD=END/4
  const us=x=>x-XF-AF+U0
  function around(X,y,Z){
    let x=Z+HALF
    const base=x,out=bulge(y)
    for(let i=0;i<4;i++)x=base-rake(y)*ease((BOW-x)/1.5)**.8-lean(y)*ease((x-XR+1.04)/.9)
    if(x<XF+AF)x=XF+AF-(XF+AF-x)/(1+out/AF)
    const w=min(1,abs(X)/narrow(y)/WIDE/(1+out/WIDE*ease((XF+AF-x)/.12)))
    if(x<XF+AF)return nose(atan2(w**(NF/2),max(0,(XF+AF-x)/AF)**(NF/2)))
    if(x>XR-AR)return U1+tail(atan2(w**(NR/2),max(0,(x-XR+AR)/AR)**(NR/2)))
    return us(x)
  }
  // The other way: a point of the wall, on the side `s` of the car (1 is right).
  const flat=q=>Math.max(0,q)
  function wall(u,y,s,off=0){
    const base=v=>{
      if(v<U0||v>U1){
        const front=v<U0,run=front?nose:tail,want=front?v:v-U1
        let a=0,b=PI/2
        for(let i=0;i<44;i++){const m=(a+b)/2;if((run(m)<want)===front)a=m;else b=m}
        return front?[XF+AF-AF*flat(cos(a))**(2/NF),WIDE*flat(sin(a))**(2/NF)]:[XR-AR+AR*flat(cos(a))**(2/NR),WIDE*flat(sin(a))**(2/NR)]
      }
      return [XF+AF+v-U0,WIDE]
    }
    const swell=([x,w])=>{const back=flat(XF+AF-x),out=bulge(y);return [x-out*back/AF,w*(1+out/WIDE*ease(back/.12))]}
    const [x,w]=swell(base(u)),e=.004,[xa,wa]=swell(base(max(0,u-e))),[xb,wb]=swell(base(min(END,u+e))),l=Math.hypot(xb-xa,wb-wa)||1
    const X=x+rake(y)*ease((BOW-x)/1.5)**.8+lean(y)*ease((x-XR+1.04)/.9)-(wb-wa)/l*off
    return [s*(w*narrow(y)+(xb-xa)/l*off),y,X-HALF]
  }

  // ---- paint. Each side is one strip, folded into a square of two by two.
  /** Cut the wall at the folds and lay each piece on its square. */
  function wrap(source){
    const {position:p,normal:n}=source.attributes,index=source.index,sides=[[],[]]
    const load=i=>{const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i);return [X,Y,Z,n.getX(i),n.getY(i),n.getZ(i),around(X,Y,Z)]}
    const between=(a,b,u)=>{const t=(u-a[6])/(b[6]-a[6]);return a.map((v,k)=>k===6?u:v+(b[k]-v)*t)}
    // The two parts of a polygon on either side of a line through it.
    const split=(poly,inside,cut)=>{
      const near=[],far=[]
      poly.forEach((a,j)=>{
        const b=poly[(j+1)%poly.length],in_=inside(a)
        ;(in_?near:far).push(a)
        if(in_!==inside(b)){const m=cut(a,b);near.push(m);far.push(m)}
      })
      return [near,far]
    }
    // Faces across the middle of the nose or the tail belong to both sides.
    const middle=(a,b)=>{const t=a[0]/(a[0]-b[0]),m=a.map((v,k)=>v+(b[k]-v)*t);m[0]=0;m[6]=around(0,m[1],m[2]);return m}
    for(let i=0;i<index.count;i+=3){
      split([0,1,2].map(k=>load(index.getX(i+k))),a=>a[0]<=0,middle).forEach((half,side)=>{
        let rest=half
        for(let k=0;k<4&&rest.length>2;k++){
          const edge=k<3?(k+1)*FOLD:Infinity,[near,far]=split(rest,a=>a[6]<=edge,(a,b)=>between(a,b,edge))
          for(let j=1;j+1<near.length;j++)for(const v of [near[0],near[j],near[j+1]])sides[side].push([...v,k])
          rest=far
        }
      })
    }
    return sides.map((list,side)=>{
      const g=new T.BufferGeometry(),at=[],facing=[],uv=[]
      for(const [x,y,z,a,b,c,u,k] of list){
        at.push(x,y,z);facing.push(a,b,c)
        // Read from outside, the nose is at the right on the door side.
        const across=(u-k*FOLD)/FOLD,s=side?1-across:across,v=min(1,max(0,(y-LOW)/TALL))
        const tile=side?3-k:k,fit=q=>GUTTER+(1-2*GUTTER)*q
        uv.push((tile%2+fit(s))/2,(1-(tile>>1)+fit(v))/2)
      }
      g.setAttribute('position',new T.Float32BufferAttribute(at,3))
      g.setAttribute('normal',new T.Float32BufferAttribute(facing,3))
      g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
      g.setIndex([...Array(at.length/3).keys()])
      return g
    })
  }
  /** Paint a side in metres: u to the right from the nose, y up. */
  function sheet(side,draw){
    return canvasMap(2048,2048,(c,w,h)=>{
      const half=w/2,k=half*(1-2*GUTTER)/FOLD,q=half*(1-2*GUTTER)/TALL
      for(let tile=0;tile<4;tile++){
        const x=tile%2*half,y=(tile>>1)*half
        c.save();c.beginPath();c.rect(x,y,half,half);c.clip()
        c.translate(x+half*GUTTER-tile*FOLD*k,y+half*(1-GUTTER)+LOW*q)
        c.scale(k,-q)
        if(side){c.translate(END,0);c.scale(-1,1)}
        draw(c,side)
        c.restore()
      }
    })
  }
  return {END,U0,us,around,wall,wrap,sheet}
}
