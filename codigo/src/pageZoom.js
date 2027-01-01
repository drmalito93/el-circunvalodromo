// The browser can enlarge the whole page with a pinch or a double tap. The
// game answers every touch on the road itself, so a page enlarged in a menu
// could not be made smaller again there. Nothing enlarges it now, and if it
// is enlarged anyway (Safari may reopen it that way) fingers can shrink it.
const near=40,quick=350
export function guardPageZoom(win=window){
  const {document:doc,visualViewport:sight}=win
  const enlarged=()=>(sight?.scale??1)>1.01
  const mark=()=>doc.documentElement.classList.toggle('enlarged',enlarged())
  sight?.addEventListener('resize',mark)
  mark()
  // Trackpads send these too, and there the browser's own zoom does no harm.
  if(win.navigator.maxTouchPoints>0){
    // Safari ignores maximum-scale, and touch-action on inline text.
    for(const pinch of ['gesturestart','gesturechange'])win.addEventListener(pinch,e=>{
      if(!enlarged()||e.scale>1)e.preventDefault()
    },{passive:false})
    let last=null
    win.addEventListener('touchend',e=>{
      const at=e.changedTouches[0],target=e.target
      const again=last&&e.timeStamp-last.time<quick&&Math.hypot(at.clientX-last.x,at.clientY-last.y)<near
      last={time:e.timeStamp,x:at.clientX,y:at.clientY}
      if(!again||!e.cancelable||enlarged()||win.getComputedStyle(target).display!=='inline'||!target.click)return
      e.preventDefault()
      target.click()
    },{passive:false})
  }
  return enlarged
}
