// Stages use square height tiles with power-of-two subdivisions. Fitting
// heights alone leaves T-junctions after perspective division and rounding
// to the raster grid. Give both sides the very same sequence of vertices.
const channels={pos:3,col:3,uv:2,norm:3,yard:4}

function duplicate(target,source,index){
  if(target===source)return index
  const p=target.pos.length/3
  for(const name in channels){
    const from=source[name],to=target[name]
    if(!from?.length)continue
    const width=channels[name],offset=index*width
    for(let i=0;i<width;i++)to.push(from[offset+i])
  }
  return p
}

// A cell has two triangles. Each has up to two subdivided edges, starting
// at its outer corner. Connect the first new vertex to the opposite edge,
// then fan out the remaining segments. This also handles a corner meeting
// two different resolutions without a degenerate triangle or a skirt.
function corner(idx,p,q,r,edge,k,other,j){
  if(!edge&&!other){
    idx.push(p,q,r)
    return
  }
  const start=edge?k*edge.ratio:0
  const pivot=edge?edge.ids[start+1]:q
  if(other){
    const {ratio,ids}=other
    for(let t=j*ratio;t<(j+1)*ratio;t++)idx.push(pivot,ids[t+1],ids[t])
  }else idx.push(pivot,r,p)
  if(edge){
    for(let t=start+1;t<start+edge.ratio;t++)idx.push(edge.ids[t],edge.ids[t+1],r)
  }
}

export function stitchTiles(patches,key){
  for(const {i,j,n,base,batch} of patches.values()){
    const width=n+1,{idx}=batch
    // Walk west and north from NW, east and south from SE.
    function side(di,dj){
      const other=patches.get(key(i+di,j+dj))
      if(!other||other.n<=n)return
      const count=other.n,ratio=count/n
      const forward=di+dj<0
      const offset=di<0?count:dj<0?count*(count+1):0
      const stride=di?count+1:1
      const ids=[]
      for(let t=0;t<=count;t++){
        const s=forward?t:count-t
        if(t%ratio===0){
          ids.push(base+(di>0?n:dj>0?n*width:0)+s/ratio*(di?width:1))
        }else{
          ids.push(duplicate(batch,other.batch,other.base+offset+s*stride))
        }
      }
      return {ids,ratio}
    }
    const west=side(-1,0),north=side(0,-1),east=side(1,0),south=side(0,1)
    for(let z=0;z<n;z++){
      for(let x=0;x<n;x++){
        const a=base+x+z*width,b=a+width
        corner(idx,a,b,a+1,x===0&&west,z,z===0&&north,x)
        corner(idx,b+1,a+1,b,x===n-1&&east,n-z-1,z===n-1&&south,n-x-1)
      }
    }
  }
}
