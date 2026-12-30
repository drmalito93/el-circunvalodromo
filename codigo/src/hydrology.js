import {bedSample,roadWater,smooth} from './surface.js'
import {clamp,mix} from './stages.js'
import {noise} from './noise.js'
import {liaisonLength} from './liaison.js'

// One continuous survey in road metres for the contact patches and the GPU.
// Store 256 m strips side by side, duplicating the last row of each strip.
// A full-length stage fits in a single R8 texture on a WebGL2 device.
const samples=4,span=256,steps=span*samples,columns=49
const zero=.35,unit=.002
const maps=new WeakMap()

// Thin sheets running down from the rock face or along a worn wheel track.
// Each entry gives station, centre, longitudinal and transverse radii,
// skew (metres downhill per metre across), and the peak water level.
const runoff={
  balea:[
    [59,.96,6.1,1.58,-.83,.746],[111,-1.34,4.2,1.37,.78,.725],
    [149,-.13,5.9,1.68,-1.11,.763],[208,.84,8.2,1.32,-.52,.762],
    [251,-1.04,5.7,1.51,.91,.741],[321,1.16,4.7,1.84,-1.56,.711],
    [443,.23,4.6,2.38,-1.73,.737],[522,-.96,6.7,1.4,.74,.772],
    [676,1.34,6.1,1.86,.64,.738],[762,-.14,4.2,2.81,-1.26,.729],
    [939,-1.23,6.5,1.38,.47,.751],[1068,.56,7.3,1.65,-.79,.746],
    [1281,-1.11,4.6,2.16,-.86,.729],[1449,.58,5.1,1.91,-1.26,.748],
    [1578,-.52,6.8,1.35,.93,.739],[1662,1.14,7.1,1.96,.28,.737],
    [1819,-1.01,4.8,1.74,1.12,.728],[1988,.65,6.6,1.31,-.42,.742],
    [2136,.48,5.7,1.64,.77,.749],[2259,.42,7.6,2.93,-1.23,.752],
    [2273,.69,4.8,3.8,-1.64,.785],[2314,-1.15,5.1,1.55,.59,.757],
    [2432,.87,5.9,1.34,-.78,.732],[2562,1.87,7.19,1.18,-.83,.721],
    [2660,-1.23,7.1,1.91,-.76,.752],[2785,2.1,4.6,1.85,.86,.724],
    [2942,-.81,5.34,2.12,-.74,.741],[3038,.65,6,1.38,-1.12,.728],[3188,-1.36,5.7,1.2,-.63,.713]
  ],
  santa:[
    [49,.94,5.1,1.32,.68,.728],[174,-.85,7.1,1.71,-.61,.723],
    [384,.8,6.5,1.46,-.32,.705],[641,-.65,5.2,1.7,-.64,.749],
    [955,-.53,7.1,1.49,.62,.738],[1011,.35,4.9,1.69,-1.28,.721],
    [1055,-.74,4.1,1.53,.81,.725],[1171,.31,4.5,2.1,1.03,.718],
    [1405,.94,7.4,1.48,-.29,.715],[1611,-.62,5.1,1.55,.51,.737],
    [1926,.58,7.3,1.44,.36,.728],[2154,-.45,5.7,1.75,-.91,.714],
    [2302,.77,7.5,1.47,-.44,.731],[2489,-1.7,6.51,1.23,.82,.747],[2587,.65,6.1,1.22,-.72,.723],
    [2712,-1.15,5.5,1.95,.76,.759],[2874,.65,5.34,1.29,-1.25,.737],
    [3015,-.83,6.2,1.31,.81,.746],[3196,1.13,7.1,1.37,-.76,.731]
  ]
}

// Call only the major flows picked out on reconnaissance. Look up their
// actual extent and level in the same survey used by the tyres and shaders.
// Patches in a wheel rut and shallow sheen elsewhere need no special call.
const calls={
  balea:[149,762,1068,2259,2660,3038],
  santa:[174,955,1055,1611,2154,2712,3196]
}
export function waterCall(track,note,wetness){
  if(!(wetness>.55)||!calls[track.id])return null
  for(const s of calls[track.id]){
    if(s>=note.s+note.len)continue
    const sheet=runoff[track.id].find(entry=>entry[0]===s)
    // The lip can be wet even if the flow peaks just before turn-in.
    if(sheet&&s+sheet[2]>=note.s&&roadWater(sheet[5],wetness)>.55)return sheet
  }
  return null
}

function bake(track){
  const half=track.width*.5,gravel=track.surface==='gravel'
  const strips=Math.ceil((track.length+2*liaisonLength)/span)
  const width=columns*strips,height=steps+1,bytes=new Uint8Array(width*height)
  const sheets=runoff[track.id]||[],bed={}
  for(let strip=0;strip<strips;strip++)for(let row=0;row<=steps;row++){
    const s=span*strip+row/samples-liaisonLength
    const sheet=sheets.find(a=>Math.abs(a[0]-s)<a[2]+a[3]*Math.abs(a[4]))
    for(let i=0;i<columns;i++){
      const d=(i/(columns-1)*2-1)*half
      const surface=bedSample(s,d,half,gravel,bed)
      const broken=noise(d*3.1+s*.17,s*1.83)-.5
      let level=surface.level+(gravel?.007:.044)+.043*broken
      if(sheet){
        const cross=d-sheet[1]
        const along=s-sheet[0]-cross*sheet[4]
        const radius=(cross/sheet[3])**2+(along/sheet[2])**2
        const runoff=sheet[5]-.25*radius+.15*(surface.level-.51)+.047*broken
        level=Math.max(level,runoff)
      }
      bytes[strip*columns+i+row*width]=clamp(Math.round((level-zero)/unit),0,255)
    }
  }
  return {bytes,width,height,half,strips}
}

// A race over several laps shares the survey of its circuit.
export function waterSurvey(track){
  track=track.base??track
  if(!maps.has(track))maps.set(track,bake(track))
  return maps.get(track)
}

// Same linear interpolation and half-texel offset as pondLevel() in GLSL.
export function readSurvey(field,s,d){
  const y=clamp(s+liaisonLength,0,field.strips*span)*samples
  const strip=Math.min(Math.floor(y/steps),field.strips-1)
  const row=Math.min(Math.floor(y)-strip*steps,steps-1)
  const x=clamp(.5+.5*d/field.half,0,1)*(columns-1)
  const col=Math.min(Math.floor(x),columns-2)
  const {bytes,width}=field
  const i=row*width+strip*columns+col
  return zero+unit*mix(mix(bytes[i],bytes[i+1],x-col),mix(bytes[i+width],bytes[i+width+1],x-col),y-strip*steps-row)
}

export function sampleWater(track,s,d,wet,shoulder,t){
  const level=readSurvey(waterSurvey(track),track.circuit?track.at(s):s,d)
  let cover=roadWater(level,wet)*(1-.89*shoulder)
  if(track.bridge){
    const [a,b]=track.bridge
    cover*=smooth(.052,.09,Math.min(Math.abs(s-a),Math.abs(s-b)))
  }
  // Standing depth in millimetres. Damp pavement has no free-standing water.
  t.water=cover
  t.depth=cover*clamp(1.35+61*(level+.42*(wet-1)-.61),.38,12)
}

export const pondGLSL=/* glsl */ `
  uniform highp sampler2D ponds;
  float pondLevel(vec2 ground,float halfWidth){
    float y=(ground.y+${liaisonLength}.)*${samples}.;
    float strip=floor(y/${steps}.);
    float x=clamp(.5+.5*ground.x/halfWidth,0.,1.)*${columns-1}.;
    vec2 uv=vec2(strip*${columns}.+x,y-strip*${steps}.)+.5;
    return ${zero}+${255*unit}*textureLod(ponds,uv/vec2(textureSize(ponds,0)),0.).r;
  }
`
