// Dice qué triángulos de una malla se ven desde fuera del carro. Los dibuja desde varios lados, uno
// encima de otro, y guarda los que quedan de primeros. Los vidrios tapan, porque en el tráfico son opacos.
const step=.006
const views=[]
for(const up of [-.12,.12,.5])for(let k=0;k<16;k++)views.push([k*Math.PI/8,up])
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]

// `list`: partes con vertices[].p e index. Devuelve, por parte, un Uint8Array con 1 en los que se ven.
export function seenOutside(list){
  const seen=list.map(p=>new Uint8Array(p.index.length/3))
  for(const [turn,up] of views){
    const c=Math.cos(up),s=Math.sin(up),a=Math.sin(turn),b=Math.cos(turn)
    const toward=[a*c,s,b*c],right=[b,0,-a],above=[-a*s,c,-b*s]
    const flat=list.map(p=>p.vertices.map(v=>[dot(v.p,right)/step,dot(v.p,above)/step,dot(v.p,toward)]))
    let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9
    for(const p of flat)for(const [x,y] of p){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
    x0=Math.floor(x0);y0=Math.floor(y0)
    const wide=Math.ceil(x1)-x0+1,tall=Math.ceil(y1)-y0+1
    const depth=new Float32Array(wide*tall).fill(-1e9),owner=new Int32Array(wide*tall).fill(-1),starts=[]
    let total=0
    list.forEach((part,n)=>{
      starts.push(total)
      for(let i=0;i<part.index.length;i+=3,total++){
        const [A,B,C]=[0,1,2].map(k=>flat[n][part.index[i+k]]),area=(B[0]-A[0])*(C[1]-A[1])-(C[0]-A[0])*(B[1]-A[1])
        if(Math.abs(area)<1e-6)continue
        for(let y=Math.ceil(Math.min(A[1],B[1],C[1]));y<=Math.max(A[1],B[1],C[1]);y++)for(let x=Math.ceil(Math.min(A[0],B[0],C[0]));x<=Math.max(A[0],B[0],C[0]);x++){
          const u=((x-A[0])*(C[1]-A[1])-(C[0]-A[0])*(y-A[1]))/area,v=((B[0]-A[0])*(y-A[1])-(x-A[0])*(B[1]-A[1]))/area
          if(u<0||v<0||u+v>1)continue
          const at=(y-y0)*wide+x-x0,z=A[2]+u*(B[2]-A[2])+v*(C[2]-A[2])
          if(z>depth[at]){depth[at]=z;owner[at]=total}
        }
      }
    })
    for(const id of owner)if(id>=0){
      let n=starts.length-1
      while(starts[n]>id)n--
      seen[n][id-starts[n]]=1
    }
  }
  return seen
}
