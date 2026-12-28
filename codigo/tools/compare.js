import {windscreenBand} from '../src/visibility.js'

// Pixel regression check for the onboard window. Test only the game's own
// WebGL surface, after the interior has been composed. Report bounding boxes
// for any holes or missing edges. The development page never stores frames.
export function compareBands(renderer,vehicle,step,mode,write){
  if(mode!==0&&mode!==3)return write('Select Cockpit or Shoulder first')
  const canvas=renderer.r.domElement
  const gl=renderer.r.getContext()
  const w=canvas.width,h=canvas.height
  const full=new Uint8Array(4*w*h),crop=new Uint8Array(full.length)
  const render=(on,buffer)=>{
    renderer.cropCabin=on
    // Let the wet-road reflection complete one whole three-frame cycle
    // in both passes. Freeze the shutter and the temporal sample index.
    for(let i=0;i<3;i++){renderer.frame=0;step(0,1)}
    gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,buffer)
  }
  const lines=[]
  const {rate,roll,pitch,heave}=vehicle
  try{
    for(const direction of [0,-1,1]){
      vehicle.rate=4*direction
      vehicle.roll=.136*direction
      vehicle.pitch=.094*direction
      vehicle.heave=.052*direction
      render(false,full);render(true,crop)
      const [bottom,top]=windscreenBand(mode===3,renderer.aspect,direction*.106)||[0,1]
      let count=0,x0=w,y0=h,x1=0,y1=0,large=0,edges=0
      for(let i=0;i<full.length;i+=4){
        const err=Math.max(Math.abs(full[i]-crop[i]),Math.abs(full[i+1]-crop[i+1]),
          Math.abs(full[i+2]-crop[i+2]),Math.abs(full[i+3]-crop[i+3]))
        if(err<6)continue
        count++
        const x=i/4%w,y=h-1-Math.floor(i/4/w)
        if(y<=(1-top+.005)*h||y>=(1-bottom-.005)*h)edges++
        x0=Math.min(x,x0);x1=Math.max(x,x1)
        y0=Math.min(y,y0);y1=Math.max(y,y1)
        if(err>45)large++
      }
      lines.push('turn '+direction+' '+edges+' edge, '+count+' total, '+large+' large'+(count?' ('+x0+','+y0+' - '+x1+','+y1+')':''))
    }
  }finally{
    Object.assign(vehicle,{rate,roll,pitch,heave})
    renderer.cropCabin=true
    renderer.frame=0
    step(0)
  }
  write(w+'×'+h+' · '+lines.join(' · '))
}
