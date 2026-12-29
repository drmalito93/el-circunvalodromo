// The track's geometry, written by tools/circunvalar/mod.py. Every attribute
// is a column of differences, with its low and high bytes kept apart.
const tiers={suelo:'ground',cerca:'detail',medio:'near',lejos:'far',luz:'glow',marca:'mark'}

export function unpackMeshes(buffer,datum){
  const bytes=new Uint8Array(buffer),start=4+new DataView(buffer).getUint32(0,true)
  const heads=JSON.parse(new TextDecoder().decode(bytes.subarray(4,start)))
  return heads.map(h=>{
    let at=start+h.o
    const short=(out,offset,step,base=0,scale=1)=>{
      for(let i=0,v=0;i<h.n;i++){
        const u=bytes[at+i]|bytes[at+h.n+i]<<8
        v=v+(u>>>1^-(u&1))&65535
        out[offset+i*step]=base+v*scale
      }
      at+=2*h.n
    }
    const signed=(out,offset,step)=>{
      for(let i=0,v=0;i<h.n;i++){
        v=v+bytes[at+i]&255
        out[offset+i*step]=v
      }
      at+=h.n
    }
    const position=new Float32Array(h.n*3),uv=new Float32Array(h.n*2),normal=new Int8Array(h.n*4),layer=new Uint8Array(h.n)
    const base=[h.a[0],h.a[1]-datum,h.a[2]]
    for(let k=0;k<3;k++)short(position,k,3,base[k],h.s[k])
    for(let k=0;k<3;k++)signed(normal,k,4)
    for(let k=0;k<2;k++)short(uv,k,2,0,h.u[k])
    signed(layer,0,1)
    const index=h.n>65535?new Uint32Array(h.i):new Uint16Array(h.i)
    for(let i=0,v=0;i<h.i;i++){
      const u=bytes[at+i]|bytes[at+h.i+i]<<8|bytes[at+2*h.i+i]<<16
      index[i]=v+=u>>>1^-(u&1)
    }
    return {tier:tiers[h.t],sheet:h.k,stage:h.r,position,normal,uv,layer,index}
  })
}
