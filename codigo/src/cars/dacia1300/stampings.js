// Cross-sections adapted from "Renault 12" by boitaloran, CC BY 4.0.
// https://sketchfab.com/3d-models/renault-12-f8c26a68a3dd45b492d6d9a33cda6fcd
// https://creativecommons.org/licenses/by/4.0/
// Scaled to the axle centres, sectioned, resampled, then refitted to the
// Dacia. Values in mm, not a second render mesh or baked lighting.
import {mix,clamp,smooth} from './extSurface.js'

// Unequally spaced samples with slope-limited cubic interpolation. Limiting
// the slope prevents a bulge where a pressing runs into a flat panel.
function shape(axis,values) {
  const n=axis.length-1
  const slopes=axis.slice(1).map((v,i)=>(values[i+1]-values[i])/(v-axis[i]))
  const tangent=[slopes[0]]
  for(let i=1;i<n;i++){
    const a=slopes[i-1],b=slopes[i]
    tangent.push(a*b>0?2*a*b/(a+b):0)
  }
  tangent.push(slopes[n-1])
  return x=>{
    if(x<=axis[0])return values[0]
    if(x>=axis[n])return values[n]
    let i=0
    while(axis[i+1]<x)i++
    const h=axis[i+1]-axis[i],t=(x-axis[i])/h
    return mix(values[i],values[i+1],smooth(t))+t*(1-t)*h*((1-t)*tangent[i]-t*tangent[i+1])
  }
}

// Outer door skins, 330 mm ahead of and 680 mm behind the axle midpoint.
// Remove the white stripe's raised edge before forming the new waistline.
const heights=[250,285,315,345,380,400,460,540,603,639,680,690,700,732,770,799,824,850,872,878]
const front=shape(heights,[706,729,750,770,785,791,798,802,804,806,809,805,796,779,760,743,726,708,693,689])
const rear=shape(heights,[707,729,748,769,786,792,800,804,806,807,809,806,797,784,766,748,730,709,693,690])
export function shoulderInset(z,t){
  const y=680+198*clamp(t),k=smooth((z+.4)/1.16)
  return (809-mix(front(y),rear(y),k))/(120-k)
}
export function sillInset(z,drop){
  const y=680-1000*drop
  return (809-mix(front(y),rear(y),smooth((z+.4)/1.16)))*.001
}

// Transverse curvature across the bonnet. The longitudinal rib, gutters
// and edge radii belong to the early Dacia and are formed separately.
const offsets=[3,60,105,180,240,310,380,450,530,600,640]
const nose=shape(offsets,[832,831,830,830,828,822,817,812,804,798,794])
const bonnet=shape(offsets,[873,873,872,871,868,864,860,856,852,848,845])
const cowl=shape(offsets,[914,914,913,909,906,902,898,894,890,885,882])
export function crownDrop(z,u){
  const x=640*Math.abs(u)
  return .001*mix(mix(832-nose(x),873-bonnet(x),smooth((z+1.77)/.3)),
    914-cowl(x),smooth((z+1.47)/.365))
}

// The pressed lens changes width with height, and the two edges have
// different radii. Sample a whole horizontal slice before mirroring it.
const rows=[586,590,594,600,604,610,618,630,639,650,661,678,690,695,702,706,710,714]
const inner=shape(rows,[464.51,445.25,439.07,434.54,432.69,430.63,428.28,425.31,
  423.94,423.66,424.69,428.05,432.05,434.26,438.60,442.01,447.56,466.92])
const outer=shape(rows,[618.31,632.67,638.46,644.37,647.32,650.73,653.85,656.58,
  657.74,658.33,658.16,656.32,653.26,651.08,646.67,642.56,636.08,621.97])
export function lensInset(t,inboard){
  const y=586+128*clamp(t)
  return (inboard?inner(y)-423.66:658.33-outer(y))/234.67
}
