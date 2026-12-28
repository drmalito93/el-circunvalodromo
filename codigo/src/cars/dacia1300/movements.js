import {clamp,smooth,pi,mix} from './extSurface.js'
import {own} from '../../variant.js'

// Hand positions on the physical rim, measured counter-clockwise from
// 3 o'clock. The return strokes are staggered so the grips alternate.
const period=1.832,returning=.801
export function steeringGrip(angle,side,out={},otherHand=0){
  if(own){
    // The drawn wheel stays within a quarter turn, so the hands never let go.
    out.polar=(side<0?pi-.21:.21)-angle
    out.free=0
    return out
  }
  const direction=angle>=0?1:-1
  const travel=Math.abs(angle)
  const displacement=direction*side>0?.916:0
  const passage=(travel+displacement)/period
  const count=Math.floor(passage)
  const reposition=clamp(1-((1+count)-passage)*period/returning)
  const stroke=direction*(travel-period*(count+smooth(reposition)))
  out.polar=(side<0?pi-.21:.21)-stroke
  out.free=Math.sin(pi*reposition)**2*(side<0?1-smooth(otherHand*3.1):1)
  return out
}

const across=gear=>gear<0||gear===5?1.96:gear>2?1:-1
const depth=gear=>gear<0||gear%2===0?1:-1

// Move out of the selected slot, across the centre of the H and then
// into the next slot. A same-plane shift is a single direct stroke.
export function gate(view,out={}){
  const to=view.gear||1
  const from=view.oldGear||to
  const t=1-clamp((view.shiftWait||0)/.45)
  const x=across(from),y=across(to)
  out.horizontal=mix(x,y,smooth((t-.43)/.125))
  out.longitudinal=x===y?mix(depth(from),depth(to),smooth((t-.314)/.34)):
    depth(from)*(1-smooth((t-.301)/.139))+depth(to)*smooth((t-.546)/.135)
  out.change=smooth(t/.323)*smooth((1-t)/.334)
  out.brake=smooth(view.brakeReach??(view.handbrake?1:0))
  return out
}

// Radians at the pivot of the upright rally lever, shared by both rigs.
export const hydraulicAngle=reach=>-.059+.291*reach
