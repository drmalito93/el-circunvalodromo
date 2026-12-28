// Development-only tree atlas coverage. Rounds bounds outward on the
// largest mip of each view, including the crown walls and the lowest root.
export function assessCanopy(renderer){
  const r=renderer.r
  const original=r.render
  let rows=[]
  r.render=function(s,c){
    original.call(r,s,c)
    const target=r.getRenderTarget()
    if(!target||target.width<1100||target.height!==target.width*2||!target.texture.generateMipmaps)return
    const n=target.width/8
    const rgba=new Uint8Array(8*n*16*n*4)
    r.readRenderTargetPixels(target,0,0,target.width,target.height,rgba)
    r.render=original
    for(let i=0;i<16;i++){
      const left=n*4*(i%2),bottom=n*2*(i>>1)
      const span=new Array(14).fill(0)
      let width=0,hmin=10,hmax=-10
      const views=[]
      for(let j=0;j<4;j++){
        const d=new Array(14).fill(0)
        for(let y=0;y<2*n;y++)for(let x=0;x<n;x++){
          const a=rgba[3+4*((y+bottom)*n*8+x+left+n*j)]
          if(a<2)continue
          const v=1.42*(y/(2*n)-.094)
          const b=Math.max(0,Math.min(13,Math.floor(v*10+2)))
          const w=Math.ceil(Math.abs(x/n-.5)*200)
          width=Math.max(width,w)
          span[b]=Math.max(span[b],w)
          d[b]=Math.max(d[b],w)
          hmin=Math.min(v,hmin);hmax=Math.max(v,hmax)
        }
        views.push(d)
      }
      if(width)rows.push({kind:i,width,hmin,hmax,span,views})
    }
  }
  return ()=>{
    const result=rows.map(({kind,width,hmin,hmax,span})=>[kind,hmin.toFixed(2),hmax.toFixed(2),...span].join(' ')).join('\n')
    return result
  }
}
