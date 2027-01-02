// Kerbs, sills, frames and other slivers in the ground and near tiers would
// be drawn as far as the walls they belong to, though past a few hundred
// metres they are thinner than a pixel. They get a mesh, and a reach, of
// their own. Tall slivers stay: a pole still reads as a line from afar.
export const thinReach=260
const width=.45,height=1.6,fewest=60
const sheets=new Set(['a','b','h','estaciones'])

const sliver=(p,a,b,c)=>{
  const ux=p[b]-p[a],uy=p[b+1]-p[a+1],uz=p[b+2]-p[a+2],vx=p[c]-p[a],vy=p[c+1]-p[a+1],vz=p[c+2]-p[a+2]
  if(Math.max(0,uy,vy)-Math.min(0,uy,vy)>height)return false
  const area=Math.hypot(uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx)
  return area<width*Math.max(Math.hypot(ux,uy,uz),Math.hypot(vx,vy,vz),Math.hypot(ux-vx,uy-vy,uz-vz))
}

// Splits the triangles of a mesh, or returns nothing when it isn't worth it.
export function takeThin({tier,sheet,position:p},index){
  // The ground itself has no slivers to spare: a missing one is a hole.
  if(!sheets.has(sheet)||tier!=='near'&&!(tier==='ground'&&sheet==='b'))return null
  const thin=[],rest=[]
  for(let i=0;i<index.length;i+=3)
    (sliver(p,3*index[i],3*index[i+1],3*index[i+2])?thin:rest).push(index[i],index[i+1],index[i+2])
  return thin.length<3*fewest?null:{thin,rest}
}
