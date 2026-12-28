// Scans of the cut banks can contain hundreds of thousands of facets.
// Bin their projected triangles once. A tyre or a corner of a tumbling
// car then tests only the faces above its own patch of ground.
const pitch=1.5
const key=(x,z)=>x*65536+z
export class StoneContact{
  constructor(){
    this.cells=new Map()
  }
  slot(x,z){
    const id=key(x,z)
    let b=this.cells.get(id)
    if(!b){b={blocks:[],loose:[]};this.cells.set(id,b)}
    return b
  }
  addMesh(geometry){
    const p=geometry.attributes.position.array,k=geometry.index.array
    for(let i=0;i<k.length;i+=3){
      const a=k[i]*3,b=k[i+1]*3,c=k[i+2]*3
      const x0=Math.floor(Math.min(p[a],p[b],p[c])/pitch)
      const x1=Math.floor(Math.max(p[a],p[b],p[c])/pitch)
      const z0=Math.floor(Math.min(p[a+2],p[b+2],p[c+2])/pitch)
      const z1=Math.floor(Math.max(p[a+2],p[b+2],p[c+2])/pitch)
      for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++){
        const cell=this.slot(x,z).blocks
        let group=cell.at(-1)
        if(group?.p!==p){
          group={p,k,starts:[]}
          cell.push(group)
        }
        group.starts.push(i)
      }
    }
  }
  addStone(x,y,z,a,h,b,angle){
    const stone={x,y,z,ca:Math.cos(angle),sa:Math.sin(angle),a,h,b}
    const r=Math.max(a,b)
    for(let i=Math.floor((x-r)/pitch);i<=Math.floor((x+r)/pitch);i++){
      for(let j=Math.floor((z-r)/pitch);j<=Math.floor((z+r)/pitch);j++)this.slot(i,j).loose.push(stone)
    }
  }
  sample(x,z,height){
    const cell=this.cells.get(key(Math.floor(x/pitch),Math.floor(z/pitch)))
    if(!cell)return height
    for(const o of cell.loose){
      const dx=x-o.x,dz=z-o.z
      const side=(o.ca*dx-o.sa*dz)/o.a,along=(o.sa*dx+o.ca*dz)/o.b
      const t=1-side*side-along*along
      if(t>0)height=Math.max(height,o.y+o.h*Math.sqrt(t))
    }
    for(const {p,k,starts} of cell.blocks)for(const i of starts){
      const a=3*k[i],b=3*k[i+1],c=3*k[i+2]
      const dx=x-p[a],dz=z-p[a+2]
      const ux=p[b]-p[a],uz=p[b+2]-p[a+2],vx=p[c]-p[a],vz=p[c+2]-p[a+2]
      const det=ux*vz-uz*vx
      if(Math.abs(det)<1e-8)continue
      const u=(dx*vz-dz*vx)/det
      if(u<0||u>1)continue
      const v=(dz*ux-dx*uz)/det
      if(v<0||u+v>1)continue
      height=Math.max(height,(1-u-v)*p[a+1]+u*p[b+1]+v*p[c+1])
    }
    return height
  }
}
