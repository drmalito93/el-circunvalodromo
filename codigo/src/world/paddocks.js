import {noise,point,random,smooth} from './core.js'

// The long hay meadows west of the final farm fall away below the road.
// Fade by valley coordinates so a change of nearest bend cannot make a step.
export function meadow(z){
  return smooth(2306,2390,-z)*(1-smooth(2852,2967,-z))
}

export function keptOpen(x,z,near,h){
  if(z> -2306||z< -2967||near.d>148)return false
  const west=near.lateral<0
  // Leave groups of trees along the east boundary and low bushes along
  // drainage lines. The distant slope still follows the measured tree cover.
  const belt=smooth(west?62:9,west?148:41,near.d)
  const cut=(west?.843:.684)*meadow(z)*(1-belt)*(h>3?1:.73)
  return .69*noise(x*.031,z*.021)+.31*noise(z*.105,x*.127)<cut
}

const paddocks=[
  [[2545,-62],[2576,-17],[2597,-9],[2638,-7.3],[2664,-8.6],[2676,-24],[2686,-55]],
  [[2699,36],[2707,12.6],[2734,8.7],[2784,6.6],[2805,9],[2825,32]],
  [[2757,-71],[2775,-32],[2782,-10],[2815,-7.4],[2856,-7.9],[2877,-11],[2892,-29],[2903,-63]],
  [[2911,-64],[2924,-23],[2947,-8.4],[2986,-7],[3003,-8.1],[3007,-17],[3031,-52]],
  [[3046,34],[3054,12],[3074,8.1],[3091,8.6],[3104,17.4],[3118,43]],
  [[3118,-35],[3128,-18],[3140,-10.7],[3151,-9],[3161,-10],[3178,-22]]
]

// String rails between stakes in world space. A rail can cross a contour,
// so sample BOTH feet on the rendered triangles. Couple each panel with its
// leading post in the existing breakable scenery and replay system.
export function makePaddocks(w){
  const m=w.details,r=random(294714)
  const posts=[]
  const timber=()=>r()<.32?0x746d62:r()<.52?0x645e54:0x5d5648
  for(const line of paddocks){
    let prev=null
    for(let i=1;i<line.length;i++){
      const anchor=([s,d])=>point(w.track.sample(s),d)
      const a=anchor(line[i-1]),b=anchor(line[i])
      const n=Math.max(1,Math.round(a.distanceTo(b)/(2.64+.66*r())))
      const heading=Math.atan2(b.x-a.x,a.z-b.z)
      const rail=timber(),brace=r()<.39
      for(let j=i===1?0:1;j<=n;j++){
        const q=a.clone().lerp(b,j===n?1:(j+.14*(r()-.5))/n)
        q.x+=.22*(r()-.5)
        q.z+=.22*(r()-.5)
        q.y=w.ground(q.x,q.z)
        const height=1.03+r()*.21
        const tip=q.clone()
        tip.x+=(r()-.5)*.136
        tip.z+=(r()-.5)*.136
        tip.y+=height
        const base=q.clone()
        base.y-=.22
        m.active=prev?w.course?.panel(prev.q,q,height,22,596):w.course?.post(q,.078,height,'wood',10,358)
        m.beam(base,tip,.128,.136,timber())
        if(prev){
          const up=(p,f)=>p.q.clone().lerp(p.tip,f)
          const lean=(v,d)=>{
            v.x+=Math.cos(heading)*d
            v.z+=Math.sin(heading)*d
            return v
          }
          const end={q,tip}
          for(const y of [.36,.826]){
            const d=.082*(y>.6?1:-1)
            const p=lean(up(prev,y),d),t=lean(up(end,y),d)
            m.beam(p.lerp(t,-.028),t.lerp(p,-.04),.048,.119+r()*.037,rail)
          }
          if(brace&&(j===1||j===n))m.beam(lean(up(prev,.20),.059),lean(up(end,.89),.059),.044,.092,rail)
        }
        m.active=null
        prev={q,tip}
        posts.push(q)
      }
    }
  }
  w.hamlet.rails={
    posts,
    clear(x,z,radius){
      if(z> -2220||z< -3040)return false
      return posts.some(p=>(x-p.x)**2+(z-p.z)**2<radius*radius+3.46)
    }
  }
}
