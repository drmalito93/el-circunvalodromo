import {carriageway,sheets} from './sheets.js'

// A height map of everything a wheel can stand on, taken from the triangles
// of the track: both carriageways, pavements, courtyards, grass and slopes.
// Half a metre between samples beside the stage, two metres further away.
const key=(i,j)=>i*32768+j
// Mown grass, where only short blades grow.
export const lawn=3,mown=4
// Concrete of the hill roads, which the wheels and the plants take as earth.
export const slab=5
const kinds=sheets.a.map(n=>carriageway(n)?2:['anden','patio','i_qanden'].includes(n)?1:n==='prado'?lawn:n==='pasto'?mown:/^(losa_|cemento_)/.test(n)?slab:0)
// Pavement slabs have kerbs of plain concrete, in the other sheet. The hills
// show an aerial photograph of the ground.
const kindOf=(mesh,layer)=>mesh.sheet==='a'?kinds[layer]:mesh.sheet==='b'?1:0

export function trackBed({meshes,route},nearest,fallback){
  const slopes=meshes.filter(m=>m.tier==='far'&&m.sheet.startsWith('o-'))
  // The coarse model of all the hills is what shows past the last tile.
  const distance=meshes.filter(m=>m.tier==='far'&&/^l(-|ejos$)/.test(m.sheet))
  const hills=heightMap([...meshes.filter(m=>m.sheet.startsWith('fondo')),...slopes],256,()=>32,nearest,
    distance.length?heightMap(distance,1024,()=>64,nearest,fallback).height:fallback,distance)
  return heightMap(meshes.filter(m=>m.tier==='ground'),32,
    (i,j)=>route.distance(i*32+16,j*32+16)<66?64:16,nearest,hills.height,slopes)
}

// `beyond` carries on where the first meshes end. It only fills what they
// leave open, and it opens no tiles of its own.
export function heightMap(meshes,size,detail,nearest,fallback,beyond=[]){
  const tiles=new Map()
  function tile(i,j){
    const k=key(i,j)
    let t=tiles.get(k)
    if(!t){
      const n=detail(i,j)
      t={n,step:size/n,h:new Float32Array((n+1)**2).fill(NaN),kind:new Uint8Array((n+1)**2)}
      tiles.set(k,t)
    }
    return t
  }
  // Decks and underpasses overlap the ground in plan. Keep whichever level
  // the stage runs on. Slabs laid on a slope simply cover it.
  const upper=(x,z,a,b)=>{
    if(Math.abs(a-b)<.7)return a>b
    const y=nearest(x,z).y
    return Math.abs(a-y)<Math.abs(b-y)
  }
  for(const mesh of [...meshes,...beyond]){
    if(mesh===beyond[0])for(const t of tiles.values())t.open=t.h.map(y=>y===y?0:1)
    const {position:p,index,layer}=mesh,outer=beyond.includes(mesh)
    for(let f=0;f<index.length;f+=3){
      const a=index[f]*3,b=index[f+1]*3,c=index[f+2]*3
      const ax=p[a],ay=p[a+1],az=p[a+2],bx=p[b]-ax,by=p[b+1]-ay,bz=p[b+2]-az,cx=p[c]-ax,cy=p[c+1]-ay,cz=p[c+2]-az
      const area=bx*cz-bz*cx
      // Kerb faces are upright and own no ground.
      if(Math.abs(area)<1e-5||Math.abs(area)<.25*Math.hypot(by*cz-bz*cy,area,bx*cy-by*cx))continue
      const kind=kindOf(mesh,layer[index[f]])
      const x0=ax+Math.min(0,bx,cx),x1=ax+Math.max(0,bx,cx),z0=az+Math.min(0,bz,cz),z1=az+Math.max(0,bz,cz)
      for(let i=Math.floor((x0-.001)/size);i<=Math.floor((x1+.001)/size);i++)
        for(let j=Math.floor((z0-.001)/size);j<=Math.floor((z1+.001)/size);j++){
          if(outer&&!tiles.has(key(i,j)))continue
          const {n,step,h,kind:marks,open}=tile(i,j)
          const u0=Math.max(0,Math.ceil((x0-i*size)/step-.001)),u1=Math.min(n,Math.floor((x1-i*size)/step+.001))
          const v0=Math.max(0,Math.ceil((z0-j*size)/step-.001)),v1=Math.min(n,Math.floor((z1-j*size)/step+.001))
          for(let v=v0;v<=v1;v++)for(let u=u0;u<=u1;u++){
            const x=i*size+u*step,z=j*size+v*step,dx=x-ax,dz=z-az
            const s=(dx*cz-dz*cx)/area,t=(bx*dz-bz*dx)/area
            if(s<-.002||t<-.002||s+t>1.002)continue
            const y=ay+s*by+t*cy,k=u+v*(n+1)
            if(outer?!open[k]||h[k]>=y:h[k]===h[k]&&!upper(x,z,y,h[k]))continue
            h[k]=y;marks[k]=kind
          }
        }
    }
  }
  // Slivers the track leaves open, mostly under buildings, take the height
  // of the ground around them.
  for(const [k,{n,step,h}] of tiles){
    const i=Math.floor(k/32768+.5),j=k-i*32768
    let open=[]
    for(let m=0;m<h.length;m++)if(h[m]!==h[m])open.push(m)
    while(open.length&&open.length<h.length){
      const set=[]
      for(const m of open){
        const u=m%(n+1),v=(m-u)/(n+1)
        let sum=0,count=0
        for(const [du,dv] of [[-1,0],[1,0],[0,-1],[0,1]]){
          if(u+du<0||v+dv<0||u+du>n||v+dv>n)continue
          const y=h[m+du+dv*(n+1)]
          if(y===y){sum+=y;count++}
        }
        if(count)set.push([m,sum/count])
      }
      if(!set.length)break
      for(const [m,y] of set)h[m]=y
      open=open.filter(m=>h[m]!==h[m])
    }
    for(const m of open){
      const u=m%(n+1)
      h[m]=fallback(i*size+u*step,j*size+(m-u)/(n+1)*step)
    }
  }
  const at=(x,z)=>tiles.get(key(Math.floor(x/size),Math.floor(z/size)))
  function height(x,z){
    const t=at(x,z)
    if(!t)return fallback(x,z)
    const {n,step,h}=t
    const a=(x-Math.floor(x/size)*size)/step,b=(z-Math.floor(z/size)*size)/step
    const i=Math.min(n-1,Math.floor(a)),j=Math.min(n-1,Math.floor(b)),u=a-i,v=b-j,k=i+j*(n+1)
    return (h[k]*(1-u)+h[k+1]*u)*(1-v)+(h[k+n+1]*(1-u)+h[k+n+2]*u)*v
  }
  // 0 for grass and earth, 1 for pavements and yards, 2 for asphalt, 3 for lawns, 4 for the verges, 5 for concrete in the hills.
  function kind(x,z){
    const t=at(x,z)
    if(!t)return 0
    const {n,step,kind}=t
    return kind[Math.round((x-Math.floor(x/size)*size)/step)+Math.round((z-Math.floor(z/size)*size)/step)*(n+1)]
  }
  return {height,kind}
}

// Gutters and slabs that are laid over the ground instead of being part of it,
// as the places they take, half a metre apart.
export function laidOver(meshes){
  const at=(x,z)=>Math.floor(x*2)*131072+Math.floor(z*2)
  const taken=new Set()
  for(const {tier,sheet,position:p,index} of meshes)if(tier==='mark'&&sheet==='b')for(let f=0;f<index.length;f+=3){
    const a=index[f]*3,b=index[f+1]*3,c=index[f+2]*3
    const bx=p[b]-p[a],by=p[b+1]-p[a+1],bz=p[b+2]-p[a+2],cx=p[c]-p[a],cy=p[c+1]-p[a+1],cz=p[c+2]-p[a+2]
    const area=Math.abs(bx*cz-bz*cx)
    if(area<1e-4||area<.5*Math.hypot(by*cz-bz*cy,area,bx*cy-by*cx))continue
    const n=Math.ceil(Math.hypot(bx,bz)*2.5),m=Math.ceil(Math.hypot(cx,cz)*2.5)
    for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
      const u=i/n,v=j/m
      if(u+v<=1.001)taken.add(at(p[a]+u*bx+v*cx,p[a+2]+u*bz+v*cz))
    }
  }
  return (x,z)=>taken.has(at(x,z))
}
