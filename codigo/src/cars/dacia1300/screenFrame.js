import {MeshPhysicalMaterial} from 'three'
import {surface,tube} from './cabParts.js'
import {onScreen,glassHeight} from './linkage.js'

// Look along the folded edge of the inner pressing. The first coordinate
// measures across the frame, the second is the depth into the car. A positive
// depth follows the normal of the inclined glass into the cabin.
const gasket=[[-.0125,-.002],[-.012,.001],[-.011,.003],[-.009,.004],[-.008,.005],
  [-.007,.0085],[-.004,.011],[.001,.012],[.003,.011],[.004,.008]]
const paint=[[.002,.006],[.003,.009],[.004,.013],[.007,.0165],[.011,.019],
  [.016,.0207],[.021,.0214],[.024,.0214],[.026,.020],[.026,.017],[.028,.014]]
const fold=[[.025,.014],[.027,.017],[.027,.021],[.028,.023],
  [.03,.024],[.032,.023],[.033,.02],[.032,.017],[.031,.014]]
const door=[[.031,.017],[.033,.019],[.035,.019],[.037,.018],[.038,.014],[.037,.01],
  [.035,.003],[.034,-.002],[.028,-.005],[.011,-.006],[-.002,-.004],[-.009,-.002]]

// The long edges are ruled lines, also in perspective. A small radius on
// the rubber turns inward at the header and the base of the screen.
function fillet(t){
  const r=t>.5?.055:.035
  const gap=r-Math.min(t,1-t)*glassHeight
  return gap>0?r-Math.sqrt(Math.max(0,r*r-gap*gap)):0
}
export function framePoint(s,t,x=0,d=0){
  const scale=.94-.237*t
  const a=onScreen(s,t,-d*scale)
  a[0]+=s*x*scale
  return a
}
export function screenFrame(shell,m){
  const enamel=new MeshPhysicalMaterial({color:m.paint.color,roughness:.27,metalness:.18,
    clearcoat:.88,clearcoatRoughness:.16})
  const lip=(s,t,x,d)=>framePoint(s,t,x-fillet(t),d)
  const half=Math.PI*.5
  const rows=[0,...Array.from({length:10},(_,i)=>(1-Math.cos(half*(i+1)/10))*.035/glassHeight),
    .15,.3,.5,.7,.85,...Array.from({length:11},(_,i)=>1-(1-Math.sin(i*half/10))*.055/glassHeight)]
  for(const s of [-1,1]){
    function strip(material,profile,at=framePoint,stations=[-.045,0,.2,.4,.6,.8,1,1.055]){
      const path=s<0?profile.slice().reverse():profile
      surface(shell,material,path.length-1,stations.length-1,(u,v,i,j)=>at(s,stations[j],...path[i]))
    }
    strip(m.black,gasket,lip,rows)
    strip(m.rubber,[[-.010,.0038],[-.009,.0048],[-.008,.0064]],lip,rows)
    // An apron closes the reveal where the quarter-round gasket leaves
    // the straight steel. No open sky between the trim and the glass.
    const reveal=(s,t,x,d)=>framePoint(s,t,.005+x*(.015+fillet(t)),d)
    strip(m.black,[[-1,.0055],[-.1,.0076],[.26,.008]],reveal,rows)
    strip(enamel,paint)
    strip(m.seam,fold)
    strip(m.bakelite,door)
    const length=[.012,.15,.4,.68,.87,.99]
    tube(shell,m.graphite,.0013,length.map(t=>framePoint(s,t,.026,.0202)),10,7)
    tube(shell,m.graphite,.00092,length.map(t=>framePoint(s,t,-.007,.009)),10,7)
    tube(shell,m.bright,.00098,length.map(t=>framePoint(s,t,.037,.0181)),10,6)
    // The top of the door bends rearwards under the headlining.
    const corner=framePoint(s,.944,.033,.02)
    tube(shell,m.black,.0058,[corner,framePoint(s,.966,.034,.02),
      [.34+s*.759,.231,-.298],[.34+s*.76,.24,-.28],
      [.34+s*.76,.247,-.247],[.34+s*.769,.25,-.143],[.34+s*.77,.246,.13]],26,9)
    tube(shell,enamel,.008,[framePoint(s,.963,.017,.007),framePoint(s,.992,.02,.008),
      [.34+s*.748,.254,-.263],[.34+s*.748,.254,-.211]],16,8)
    // Fixed triangular heel at the end of the belt strip.
    const cap=(u,v)=>[.34+s*(.759+.045*(s<0?1-u:u)-.004*v),
      -.211+.046*v,-.888-.059*v]
    surface(shell,m.rubber,1,1,cap)
  }
  // Turn the top seal around the same pane, including the 48 mm crown.
  surface(shell,m.black,52,gasket.length-1,(u,v,i,j)=>{
    const [rise,depth]=gasket[j]
    return onScreen(2*u-1,1+rise/glassHeight,-depth)
  })
  const header=[[.978,.002],[.994,.014],[1,.018],[1.013,.018],[1.044,.017]]
  surface(shell,m.seam,52,header.length-1,(u,v,i,j)=>{
    const [t,d]=header[j]
    return onScreen(2*u-1,t,-d)
  })
  const channel=Array.from({length:21},(_,i)=>onScreen(i/10-1,.993,-.014))
  tube(shell,m.rubber,.0036,channel,56,8)
}
