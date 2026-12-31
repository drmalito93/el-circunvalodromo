import * as T from 'three'
import {mistField} from '../../weather.js'

// Black smoke of a tuned diesel. The pump gives more fuel than the engine can
// burn, so each stab of the pedal throws a dark puff from the stack, and a thin
// grey trail follows while it pulls. Puffs stay where they were born, drift
// with the air that the car drags along and fade as they grow. An exhaust brake
// packs the soot behind its valve, and throws it all out when it opens.
const COUNT=130,random=()=>Math.random(),spread=()=>Math.random()*2-1
let field=null
function cloud(){
  const g=new T.PlaneGeometry(),m=new T.ShaderMaterial({name:'Diesel smoke',transparent:true,depthWrite:false,uniforms:{cloud:{value:field??=mistField()}},
    vertexShader:`
      varying vec3 cloudUV;
      varying float strength;
      void main(){
        vec4 centre=modelViewMatrix*vec4(instanceMatrix[3].xyz,1.);
        centre.xy+=position.xy*instanceMatrix[0].x;
        cloudUV=vec3(uv,instanceMatrix[0].y);
        // It clears before the chase camera drives into it.
        strength=instanceMatrix[0].z*smoothstep(1.5,5.5,-centre.z);
        gl_Position=projectionMatrix*centre;
      }
    `,
    fragmentShader:`
      varying vec3 cloudUV;
      varying float strength;
      uniform sampler2D cloud;
      void main(){
        vec2 uv=cloudUV.xy-.5;
        float a=texture2D(cloud,uv*.47+cloudUV.z).r;
        float b=texture2D(cloud,uv*1.6-.61*cloudUV.z).r;
        float w=clamp(.9-dot(uv,uv)*3.7,0.,1.);
        float density=smoothstep(.12,.72,a*.81+.36*b)*strength*w;
        gl_FragColor=vec4(vec3(.024,.022,.02),density);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})
  const o=new T.InstancedMesh(g,m,COUNT)
  o.name='humo negro'
  o.frustumCulled=false
  o.renderOrder=2
  o.count=0
  return o
}
/** Smoke from a stack whose mouth is at `mouth`, in the space of `shell`. An
 * engine in good order (`pull` 0) only shows the blow of its exhaust brake. `out`
 * is where the pipe points, in metres per second of the blow. */
export function dieselSmoke(shell,mouth,redline,{pull=1,out=[0,2.6,0]}={}){
  const puffs=[],at=new T.Vector3(),last=new T.Vector3(),drag=new T.Vector3(),local=new T.Vector3(),inverse=new T.Matrix4(),pose=new T.Matrix4(),aim=new T.Vector3(),turn=new T.Matrix3()
  let mesh=null,clock=null,gas=0,rush=0,due=0,packed=0,blast=0
  return view=>{
    const now=view.rainClock,throttle=view.throttle
    // Only a car on the road has a pedal: not the garage, nor a ghost.
    if(throttle===undefined||now===undefined){if(mesh)mesh.count=0;puffs.length=0;clock=null;return}
    // Added at the first frame, once the size of the car has been taken.
    if(!mesh)shell.add(mesh=cloud())
    shell.updateWorldMatrix(true,false)
    at.set(...mouth).applyMatrix4(shell.matrixWorld)
    const dt=clock===null?-1:now-clock
    clock=now
    // A restart, or a jump in a replay.
    if(dt<0||dt>.5||at.distanceTo(last)>25){puffs.length=0;gas=throttle;rush=due=packed=blast=0;last.copy(at);mesh.count=0;return}
    if(dt>0){
      drag.copy(at).sub(last).divideScalar(dt)
      // How far the pedal runs ahead of the turbo.
      rush=Math.min(1,Math.max(0,rush*Math.exp(-dt/.75)+Math.max(0,throttle-gas)*1.3))
      gas+=(throttle-gas)*(1-Math.exp(-dt/.35))
      const lug=1-.45*Math.min(1,Math.max(0,(view.rpm||0)/redline))
      const dark=Math.min(1,.05+throttle*(1.05*lug+.75*rush))
      // The exhaust brake cuts the fuel: nothing leaves the stack while it holds.
      // The soot packs behind the valve and goes out in one blow as it opens.
      const shut=view.shut||0
      if(shut>.5)packed=Math.min(1,packed+dt/1.2)
      else if(packed&&shut<.3){blast=Math.max(blast,packed);packed=0}
      due+=shut>.3?0:dt*(pull*(9+37*Math.min(1,throttle+rush))+115*blast)
      const thick=Math.max(dark,1.05*Math.sqrt(blast)),jet=2.6*blast,rise=out[1]>0?1.7:.35
      // The direction of the pipe turns with the truck.
      aim.set(...out).applyMatrix3(turn.setFromMatrix4(shell.matrixWorld)).multiplyScalar(blast)
      blast=blast>.02?blast*Math.exp(-dt/.3):0
      for(const q of puffs){
        q.age+=dt
        const slow=Math.exp(-dt*1.7)
        q.v.x*=slow;q.v.z*=slow;q.v.y+=(.55-q.v.y)*(1-slow)
        q.p.addScaledVector(q.v,dt)
      }
      for(let i=puffs.length;i--;)if(puffs[i].age>=puffs[i].life)puffs.splice(i,1)
      const born=Math.floor(due)
      due-=born
      for(let i=0;i<born;i++){
        if(puffs.length===COUNT)puffs.shift()
        const t=(i+random())/born
        puffs.push({p:last.clone().lerp(at,t),v:new T.Vector3(drag.x*.22+aim.x+spread()*.35,rise+pull*1.5*throttle+aim.y+spread()*.3,drag.z*.22+aim.z+spread()*.35),age:(1-t)*dt,life:1.5+random()*1.3,dark:thick,seed:random()*7,wide:.8+random()*.5+.12*jet})
      }
      last.copy(at)
    }
    inverse.copy(shell.matrixWorld).invert()
    puffs.forEach((q,i)=>{
      const t=q.age/q.life
      local.copy(q.p).applyMatrix4(inverse)
      pose.identity().setPosition(local)
      pose.elements[0]=(.17+1.75*t**.75)*q.wide
      pose.elements[1]=q.seed
      pose.elements[2]=q.dark*Math.min(1,q.age*14)*(1-t)**1.1
      mesh.setMatrixAt(i,pose)
    })
    mesh.count=puffs.length
    mesh.instanceMatrix.needsUpdate=true
  }
}
