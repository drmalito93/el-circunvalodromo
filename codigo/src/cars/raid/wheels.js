import {running} from './setup.js'
import {seq,pi,tau,smooth,mix} from '../dacia1300/extSurface.js'

// Like the other rolling assemblies, the local mould has a .29 m radius.
// The hub scales it to the section width and rolling radius in the setup.
// The narrow relief in each spoke goes through to the dark barrel.
export function gravelWheel(b,m,lathe){
  lathe(m.grille,[[-.064,.163],[.051,.163],[.061,.158],[.056,.154],[-.045,.154]],48)
  lathe(m.rim,[[-.061,.171],[.06,.171],[.071,.175],[.074,.173],[.074,.168],[.069,.167],
    [.067,.16],[.056,.157],[.042,.157]],64)
  lathe(m.trim,[[.073,.172],[.074,.172],[.0745,.17],[.074,.169]],60)
  lathe(m.rim,[[.016,.082],[.055,.084],[.059,.082],[.063,.073],[.062,.043],[.054,.031],[.023,.031]],48)
  const spoke=[[.044,-1],[.058,-1],[.064,-.76],[.064,.76],[.058,1],[.044,1],[.044,-1]]
  const pitch=tau/10
  for(let i=0;i<10;i++){
    const a=i*pitch+.25*pitch
    b.grid(m.rim,[[.067,.022,0],[.081,.017,0],[.114,.012,.003],[.15,.016,.004],[.165,.024,.002]],
      spoke,([r,w,lift],[x,u])=>[x+lift,r*Math.cos(a)-w*u*Math.sin(a),r*Math.sin(a)+w*u*Math.cos(a)])
    if(i%2===0){
      const angle=a+.5*pitch
      const y=.054*Math.cos(angle),z=.054*Math.sin(angle)
      b.cyl(m.grille,[.063,y,z],.013,.0035,'x',12)
      b.cyl(m.steel,[.066,y,z],.01,.012,'x',6)
      b.cyl(m.trim,[.072,y,z],.0058,.005,'x',12)
    }
  }
  b.cyl(m.steel,[.06,0,0],.033,.042,'x',24)
  b.cyl(m.rubber,[.079,0,0],.026,.011,'x',24)
  b.cyl(m.trim,[.085,0,0],.015,.007,'x',6)
  b.cyl(m.grille,[.089,0,0],.008,.003,'x',12)
  b.cyl(m.rubber,[.072,-.145,0],.0042,.024,'x',8)
  b.cyl(m.steel,[.084,-.145,0],.005,.009,'x',8)
}

// The flares join a new wheel cut-out. Use the same superellipse as
// the wing, with a folded return, a gasket and a ring of cap screws.
// Their outer shoulders align with the mudflap and its mounting plate.
export function flares(b,m,p){
  for(const s of [-1,1])for(const end of [-1,1]){
    const rear=end>0,z0=end*p.axle
    const [w,start,h,power]=p.arch(rear)
    const pts=seq(54,0,pi)
    function section(a,t,dx=0){
      const co=Math.cos(a),si=Math.sin(a)
      const width=(.066+.023*si)*(1-.55*smooth((co-.77)/.23)*(rear?0:1))
      const z=z0+Math.sign(co)*Math.abs(co)**(2/power)*(w+.001+width*t)
      const y=start+Math.max(0,si)**(2/power)*(h+width*t)
      const profile=p.sideWidth(z,y)
      const distance=running.halfWidth-profile-.018*(1-si)
      const sweep=1-smooth((t-.186)/.594)
      return [s*(profile+.004+sweep*distance+dx),y,z]
    }
    const rows=[0,.033,.08,.137,.196,.24,.31,.422,.54,.641,.72,.783,.93,.97,1]
    b.grid(m.slats,pts,rows,(a,t)=>section(a,t,-.003*smooth((t-.945)/.055)))
    b.grid(m.rubber,pts,[0,1],(a,v)=>{
      const [x,y,z]=section(a,0)
      return [mix(x,s*(p.sideWidth(z,y)-.006),v),y-.004*v,z]
    })
    for(const a of [0,pi]){
      b.grid(m.slats,rows,[0,1],(t,f)=>{
        const [x,y,z]=section(a,t)
        return [s*mix(Math.abs(x),p.sideWidth(z,p.floor(z))+.001,f),mix(y,p.floor(z),f),z]
      })
    }
    b.line(m.rubber,pts.map(a=>section(a,.985)),.0033,5,63)
    b.line(m.steel,pts.map(a=>section(a,.07)),.0016,5,62)
    for(const a of seq(8,.111,pi-.111)){
      const [x,y,z]=section(a,.865,.0005)
      b.cyl(m.steel,[x,y,z],.008,.004,'x',10)
      b.cyl(m.trim,[x+s*.003,y,z],.0048,.004,'x',6)
    }
    const z=z0+w+.031,x=s*p.track/2
    b.rod(m.steel,[s*.562,.477,z+.027],[s*.843,.396,z+.012],.012,8)
    b.box(m.rubber,[x,.408,z+.003],[.237,.034,.019],.003)
    b.grid(m.rubber,[-1,-.78,-.31,.1,.79,1],[0,.1,.7,.94,1],(u,v)=>[
      x+.137*u,.42-.305*v+.019*v**8*(u**6),z+.083*v*v+.013*u*u])
    b.box(m.steel,[x,.379,z+.009],[.252,.038,.03],.005)
    for(const i of [-1,0,1])b.cyl(m.trim,[x+.101*i,.378,z+.026],.0056,.008,'z',8)
    b.box(m.red,[x,.16,z+.064],[.239,.017,.007],.0018,[-.42,0,0])
  }
}
