// Hands on the map of the stage menus. A mouse drags to move, turns with the
// right button or Shift, and zooms with the wheel towards the cursor. One finger
// moves; two fingers pinch to zoom, twist to turn and slide up or down to tilt.
// A tap or a click that did not move goes to `tap`.
const slack=7
export class MapGestures{
  // `map()` is the map on show, or nothing. `free(target)` says whether a press
  // there belongs to the map and not to a button or a list.
  constructor({map,free,tap,hover,used}){
    Object.assign(this,{map,free,tap,hover,used,hands:new Map(),pair:null,still:null})
  }
  down(e){
    if(!this.map()||!this.free(e.target)||e.button===1)return
    const touch=e.pointerType==='touch'
    // Two hands at most, and a mouse never joins a finger.
    if(this.hands.size&&!touch||this.hands.size>1)return
    this.slid=false
    // A press on a pin is the pin's own, unless it becomes a drag.
    this.pin=!!e.target?.closest?.('.mapLabel')
    this.hands.set(e.pointerId,{x:e.clientX,y:e.clientY,turn:e.button===2||e.shiftKey||e.ctrlKey})
    this.still=this.hands.size===1&&e.button!==2?[e.clientX,e.clientY]:null
    this.pair=this.hands.size===2?{...this.spread(),mode:null}:null
  }
  spread(){
    const [a,b]=[...this.hands.values()]
    return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,apart:Math.max(20,Math.hypot(b.x-a.x,b.y-a.y)),angle:Math.atan2(b.y-a.y,b.x-a.x),a:a.y,b:b.y}
  }
  move(e){
    const map=this.map(),hand=this.hands.get(e.pointerId)
    if(!map)return this.cancel()
    if(!hand){
      if(!this.hands.size&&e.pointerType==='mouse')this.hover(this.free(e.target)?[e.clientX,e.clientY]:null)
      return
    }
    const dx=e.clientX-hand.x,dy=e.clientY-hand.y
    if(this.still){
      if(Math.hypot(e.clientX-this.still[0],e.clientY-this.still[1])<slack)return
      this.still=null
      this.slid=true
      this.hover(null)
      this.used()
    }
    hand.x=e.clientX;hand.y=e.clientY
    if(!this.pair)return hand.turn?map.orbit(dx,dy):map.drag(dx,dy)
    const was=this.pair,now=this.spread()
    if(!was.mode){
      // Both fingers up or both down is a tilt. Anything else is a pinch.
      const a=now.a-was.a,b=now.b-was.b,pinch=Math.abs(now.apart-was.apart)
      if(Math.max(Math.abs(a),Math.abs(b),pinch,Math.abs(now.x-was.x))<slack)return
      if(a*b<=0&&Math.max(Math.abs(a),Math.abs(b))<2*slack&&pinch<slack)return
      was.mode=a*b>0&&Math.min(Math.abs(a),Math.abs(b))>pinch&&Math.abs(now.x-was.x)<Math.abs(now.y-was.y)?'tilt':'pinch'
      this.used()
    }
    if(was.mode==='tilt')map.orbit(0,now.y-was.y)
    else{
      map.drag(now.x-was.x,now.y-was.y)
      map.closer(Math.log(was.apart/now.apart),now.x,now.y)
      map.twist(Math.atan2(Math.sin(now.angle-was.angle),Math.cos(now.angle-was.angle)),now.x,now.y)
    }
    this.pair={...now,mode:was.mode}
  }
  up(e){
    if(!this.hands.delete(e.pointerId))return
    const still=this.still
    // The finger that stays goes on moving the map.
    this.pair=this.still=null
    if(still&&!this.pin&&e.type==='pointerup'&&this.map())this.tap(...still,e.pointerType==='touch')
  }
  // The click that ends a drag which began on a pin.
  click(e){
    if(this.slid&&this.pin){e.stopPropagation();e.preventDefault()}
    this.slid=false
  }
  wheel(e){
    const map=this.map()
    if(!map||!this.free(e.target))return
    // A pinch on a trackpad comes as a wheel with Ctrl, in small steps.
    const step=e.deltaY*(e.deltaMode===1?18:1)*(e.ctrlKey?.008:.0012)
    map.closer(Math.max(-.5,Math.min(.5,step)),e.clientX,e.clientY)
    this.used()
  }
  cancel(){this.hands.clear();this.pair=this.still=null}
}
// The stage that a press on a road goes to. `near` holds the stages under the
// finger, closest first. A road with several stages hands out the next one each
// time, in the order of `rows`, the list on show; then come the other zones.
export function choose(near,rows,now){
  const shown=rows.filter(t=>near.includes(t))
  if(shown.length)return shown[(shown.indexOf(now)+1)%shown.length]
  return near[0]??null
}
