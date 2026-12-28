// Shared by the road mesher, tyre contacts and vegetation placement.
const mix=(a,b,t)=>a+(b-a)*t
export function random(seed=12){
  let x=seed;
  return () => {
    x = Math.imul(x,1664525)+1013904223|0;
    return (x>>>0)/4294967296;
  };
}

const noiseTable = new Float32Array(65536);
const r = random(87941);
for (let i=0;i<noiseTable.length;i++) noiseTable[i] = r();
// Tileable value noise, in [0,1].
export function noise(x,z,mask=255) {
  const i=Math.floor(x), j=Math.floor(z);
  x-=i; z-=j;
  const u=x*x*(3-2*x),v=z*z*(3-2*z);
  const a=i&mask,b=(i+1)&mask,c=(j&mask)<<8,d=((j+1)&mask)<<8;
  return mix(mix(noiseTable[c|a],noiseTable[c|b],u),mix(noiseTable[d|a],noiseTable[d|b],u),v);
}
