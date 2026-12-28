// Offline relief bake for Bâlea. Run from the project directory with
// node tools/crags.mjs. ImageMagick is used only for WebP encoding.
// Input is the local adapted Copernicus survey, see topography/credits.txt.
// The erosion, snow gullies and sub-grid shape are artistic, not a survey.
import {readFileSync as file,writeFileSync as save} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {noise} from '../src/noise.js'
import {rangeSampler} from '../src/world/relief.js'
import {stages} from '../src/stages.js'
import {clamp} from '../src/world/core.js'
import {sunVector} from '../src/climate.js'

const folder='public/topography/'
const survey=rangeSampler(file(folder+'balea.bin').buffer,stages[0].startAltitude)
const n=2048,N=n*n,pitch=3
const buffer=()=>new Float32Array(N)
const surface=buffer(),datum=buffer(),strength=buffer(),flow=buffer(),flutes=buffer()
const xOf=i=>(i+.5-.5*n)*pitch
const zOf=j=>(j+.5-.5*n)*pitch-864
const normalize=(x,a,b)=>clamp((x-a)/(b-a))
function curve(x,a,b){
  const u=normalize(x,a,b)
  return u*u*(3-2*u)
}
function ridged(u,v){
  const value=noise(u,v)
  return 1-2*Math.abs(value-.5)
}
// A few persistent folds in the rock, broken by transverse joints. Warp
// the grid less near level pasture and lake beds than on the steep walls.
for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  const k=i+j*n,x=xOf(i),z=zOf(j),d=survey(x,z)
  datum[k]=d
  const dx=survey(x+14,z)-survey(x-14,z)
  const dz=survey(x,z+14)-survey(x,z-14)
  const slope=Math.hypot(dx,dz)/28
  const mountain=.31+.69*curve(d,-108,314)
  const cut=curve(slope,.047,.617)
  const weight=strength[k]=(.16+.51*cut+.37*mountain)*curve(slope,.006,.155)
  const warpX=noise(.009*x,.005*z+34)-.5
  const warpZ=noise(.0062*z,.0039*x+29)-.5
  const cross=noise(x*.034-z*.006,z*.038)-.5
  const offX=warpX*32+cross*7.7,offZ=warpZ*26+cross*5.2
  const shift=survey(x+.55*offX,z+.45*offZ)-d
  const u=x+.46*z+offX,v=z-.46*x+offZ
  const main=ridged(u*.0081,v*.0043)
  const rib=ridged(u*.025+34.33,v*.0124+91.4)
  const gash=ridged(v*.055+.63*rib,u*.0236)
  const cracks=ridged(.09*u+.23*gash,.047*v)
  const granite=(main-.59)*28+(rib-.59)*16+(gash-.59)*6.8+(cracks-.56)*3.2
  surface[k]=d+weight*(granite+.64*shift)
  flow[k]=1
}

// Accumulate runoff across the steepest neighbours in descending order.
// A counting sort at decimetre spacing avoids millions of JS objects.
const first=new Int32Array(40001).fill(-1)
const next=new Int32Array(N)
for(let i=1;i<n-1;i++)for(let j=1;j<n-1;j++){
  const k=i+n*j,b=clamp(Math.round(surface[k]*10)+20000,0,40000)
  next[k]=first[b]
  first[b]=k
}
const neighbours=[-1,1,-n,n,-n-1,-n+1,n-1,n+1]
const weights=new Float32Array(8)
for(let i=first.length-1;i>=0;i--)for(let k=first[i];k!==-1;k=next[k]){
  let sum=0,grade=0
  for(let m=0;m<8;m++){
    const dh=(surface[k]-surface[k+neighbours[m]])*(m<4?1:Math.SQRT1_2)
    const drop=Math.max(0,dh)
    grade=Math.max(grade,drop)
    weights[m]=drop*drop*drop
    sum+=weights[m]
  }
  if(sum<=0)continue
  const q=flow[k]*.981/sum
  for(let m=0;m<8;m++)flow[k+neighbours[m]]+=weights[m]*q
  flutes[k]=clamp(Math.log2(1+flow[k])*.116)*curve(grade,.026,1.66)
}
// Sharpen the drainage divides and cut the bed of each channel. Keep
// hanging valleys continuous where they join a broad scree apron.
const bed=surface.slice()
for(let j=1;j<n-1;j++)for(let i=1;i<n-1;i++){
  const k=i+j*n,h=surface[k]
  const bowl=(surface[k-1]+surface[k+1]+surface[k-n]+surface[k+n])*.25
  const channel=(flutes[k-1]+flutes[k+1]+flutes[k-n]+flutes[k+n])*.148+.406*flutes[k]
  const chip=ridged(xOf(i)*.314,zOf(j)*.246)-.5
  bed[k]=h+strength[k]*(clamp(h-bowl,-4,4)*.68+chip*1.93-9.78*channel*channel)
}
const delta=Buffer.alloc(N/4)
for(let j=0;j<n;j+=2)for(let i=0;i<n;i+=2){
  let h=0
  for(const k of [i+n*j,i+n*j+1,i+n*(j+1),i+n*(j+1)+1])h+=bed[k]-datum[k]
  delta[(i+j*n/2)/2]=clamp(Math.round(128+h),0,255)
}
if(!delta.some(v=>v>145)||!delta.some(v=>v>1&&v<103))throw Error('Missing vertical detail')

const rgb=Buffer.alloc(N*3)
const offsets=[]
const [sx,sy,sz]=sunVector(stages[0])
const ratio=sy/Math.hypot(sx,sz)
const inv=1/Math.hypot(sx,sy,sz)
function ray(x,z){
  const norm=Math.hypot(x,z)
  const line=[]
  for(const d of [1,2.1,3.8,6,9,13,19,28,40,58,87,134,193,288,392]){
    const i=Math.round(d*x/norm),j=Math.round(d*z/norm)
    line.push({i,j,offset:i+j*n,gain:1/(pitch*Math.hypot(i,j))})
  }
  return line
}
for(let a=0;a<8;a++)offsets.push(ray(Math.cos(a*Math.PI/4),Math.sin(a*Math.PI/4)))
offsets.push(ray(sx,sz))
const pack=x=>clamp(Math.round(x*255),0,255)
for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  const k=i+n*j,h=bed[k]
  const x=(bed[k+(i<n-1?1:0)]-bed[k-(i?1:0)])/(2*pitch)
  const z=(bed[k+(j<n-1?n:0)]-bed[k-(j?n:0)])/(2*pitch)
  const cos=(sy-sx*x-sz*z)*inv/Math.sqrt(1+x*x+z*z)
  let sky=0,sunlit=1
  for(let a=0;a<offsets.length;a++){
    let top=0
    const points=offsets[a]
    for(let b=0;b<points.length;b++){
      const p=points[b]
      if(p.i+i<0||p.j+j<0||p.i+i>=n||p.j+j>=n)break
      top=Math.max(top,(bed[k+p.offset]-h-.44)*p.gain)
    }
    if(a===8)sunlit=1-curve(top,ratio-.074,ratio+.091)
    else sky+=1/(1+top*top)
  }
  const ao=clamp((sky*.125-.29)*1.44)
  const slope=Math.hypot(x,z)
  const exposed=clamp(cos)*sunlit
  const crag=clamp(slope*.59)
  const gully=flutes[k]
  // Keep the high-frequency light in luminance, where WebP has full
  // resolution. Chroma encodes shelter and eroded channels.
  const key=.083+.35*ao+.546*exposed
  rgb[3*k]=pack(.66*key+.34*ao)
  rgb[3*k+1]=pack(key)
  rgb[3*k+2]=pack(.53*key+.29*gully+.18*crag)
}
if(!rgb.some(v=>v>203))throw Error('Empty lighting map')
save(folder+'balea-relief.bin',delta)
execFileSync('magick',['-size',n+'x'+n,'-depth','8','rgb:-','-quality','90',
  '-define','webp:method=5',folder+'balea-cirques.webp'],{input:rgb})
console.log('Wrote the Bâlea height corrections and surface light map.')
