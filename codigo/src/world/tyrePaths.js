import * as T from 'three'
import {clamp,mix} from '../stages.js'

// The stage is parameterised by surveyed distance and lateral metres. Store
// one contact per tyre every 10 cm of centreline. Evaluating the trace on
// the actual road keeps it stuck to banks, joints, ruts and hollow edges.
const size=1024,mask=size-1,density=10
const blank=()=>({s:0,x:0,scrub:0,liquid:0,at:0,defined:false})

export class TyrePaths{
  constructor(){
    const data=this.data=new Float32Array(size*16)
    this.rows=new Int32Array(size)
    this.map=new T.DataTexture(data,size,4,T.RGBAFormat,T.FloatType)
    this.map.wrapS=T.RepeatWrapping
    this.map.minFilter=this.map.magFilter=T.NearestFilter
    this.window=new T.Vector2()
    this.uniforms={tyrePaths:{value:this.map},trackWindow:{value:this.window}}
    this.previous=Array.from({length:4},blank)
    this.clear()
  }
  // The marks of a second car, drawn by the same road.
  twin(){
    const other=new TyrePaths()
    other.uniforms=this.uniforms
    return other
  }
  show(){
    this.uniforms.tyrePaths.value=this.map
    this.uniforms.trackWindow.value=this.window
  }
  clear(){
    this.center=null
    this.lastTime=-1
    this.data.fill(-1)
    this.rows.fill(-100000)
    for(const p of this.previous)p.defined=false
    this.map.needsUpdate=true
  }
  invalidate(n){
    const row=n&mask
    if(this.rows[row]===n)return
    this.rows[row]=n
    for(let i=0;i<4;i++){
      const index=(row+i*size)*4
      this.data[index+1]=-1
    }
  }
  // `start` is where the lap began, for a race that goes round a circuit.
  update(s,view,start=0){
    if(!view.tyres)return
    const time=view.time,center=Math.round(s*density)
    if(time<this.lastTime||Math.abs(center-(this.center??center))>size/2)this.clear()
    this.window.set(s,time)
    if(time===this.lastTime&&center===this.center)return
    const sameRun=view.tyres===this.contacts||view.penalty!==undefined&&view.penalty===this.penalty
    this.penalty=view.penalty
    this.contacts=view.tyres
    if(this.center!==null){
      const step=Math.sign(center-this.center)
      // Recycle a slot at the edge of the interval before it can come
      // back into range, including when reversing or recovering.
      for(let i=this.center;i!==center;i+=step)this.invalidate(i+step*(size/2))
    }
    const write=this.data
    for(let i=0;i<4;i++){
      const t=view.tyres[i],last=this.previous[i]
      const station=t.station==null?null:t.station-start
      if(station==null||!Number.isFinite(t.across))continue
      const x=t.across,point=station*density
      const distance=point-last.s
      const slip=Math.abs((t.vx??0)-t.speed)+Math.abs(t.vy??0)*.72
      const contact=clamp((t.normal-.091)*1.46,0,1)
      const skid=T.MathUtils.smoothstep(slip,.88,7.1)
      const scrub=contact*(skid*(1-t.loose*.57)+t.loose*(.51+.26*t.wet))
      const liquid=contact*(.38*t.wet+.62*t.water)*clamp((view.speed-3)/46,0,1)
      const continuous=sameRun&&last.defined&&Math.abs(distance)<115&&time-last.at<.29
      if(continuous&&Math.abs(distance)>.0001){
        const direction=Math.sign(distance)
        // Write just the stations crossed in this interval. In particular
        // a stopped car cannot refresh the age of a stagnant water trail.
        const first=direction>0?Math.floor(last.s)+1:Math.ceil(last.s)-1
        for(let n=first;direction*(point-n)>=0;n+=direction){
          this.invalidate(n)
          const b=((n&mask)+i*size)*4
          const f=clamp((n-last.s)/distance,0,1)
          const lateral=mix(last.x,x,f)
          const old=write[b+1]>=0&&Math.abs(write[b]-lateral)<.04?write[b+2]:0
          write[b]=lateral
          write[b+1]=mix(last.at,time,f)
          write[b+2]=Math.max(old,mix(last.scrub,scrub,f))
          write[b+3]=mix(last.liquid,liquid,f)
        }
      }
      last.s=point;last.x=x;last.scrub=scrub
      last.liquid=liquid;last.at=time;last.defined=true
    }
    this.lastTime=time;this.center=center
    this.map.needsUpdate=true
  }
  dispose(){this.map.dispose()}
}

export const traces=/*glsl*/`
  uniform highp sampler2D tyrePaths;
  uniform vec2 trackWindow;
  vec3 readPath(vec2 at,float width){
    float along=at.y*${density}.;
    float weight=1.-smoothstep(27.,48.,abs(at.y-trackWindow.x));
    vec3 strongest=vec3(0.);
    if(weight<=.001)return strongest;
    int base=int(floor(along));
    float phase=fract(along);
    for(int i=0;i<4;i++){
      vec4 a=texelFetch(tyrePaths,ivec2(base & ${mask},i),0);
      vec4 b=texelFetch(tyrePaths,ivec2((base+1) & ${mask},i),0);
      if(min(a.y,b.y)<0.||abs(a.x-b.x)>.46||abs(a.y-b.y)>.41)continue;
      vec4 tap=mix(a,b,phase);
      float age=max(0.,trackWindow.y-tap.y);
      float sx=(a.x-b.x)*${density}.;
      float lateral=abs(at.x-tap.x)*inversesqrt(1.+sx*sx);
      float footprint=1.-smoothstep(.067-width,.086+width,lateral);
      float tread=.78+.22*cos(lateral*154.)*(1.-smoothstep(.004,.019,width));
      float pressed=footprint*tread*max(.35,1.-age*.022);
      float wash=exp(-age*1.6);
      float edge=abs(lateral-(.079+min(age,.9)*.103));
      float wake=(1.-smoothstep(.008,.051+width,edge))*(1.-smoothstep(.045,.91,age));
      strongest=max(strongest,vec3(pressed*tap.z,footprint*tap.w*wash,wake*tap.w));
    }
    return strongest*weight;
  }
`
