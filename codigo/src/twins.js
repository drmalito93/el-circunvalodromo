import {ColorManagement,SRGBColorSpace,Matrix4,Vector4,WebGLRenderTarget} from 'three'

// A headset shows two pictures that differ only by the space between the eyes.
// Here every call draws both at once, in the two layers of one picture, so the
// processor does the work of a single eye. The scene is drawn for the left eye,
// and the card itself carries each point over to where the right one sees it.
const eyes=2
export const twinSpace='srgb-twin'
// Same colours under another name. Three.js keeps one set of programs for each
// colour space, and those of the headset can't draw anywhere else.
ColorManagement.define({[twinSpace]:ColorManagement.spaces[SRGBColorSpace]})
export const isTwin=target=>target?.texture.colorSpace===twinSpace

export function twinShader(source){
  const start=/^\s*#version 300 es[^\n]*\n/
  if(!start.test(source)||!/\bgl_Position\b/.test(source))return source
  return source.replace(start,`#version 300 es
#extension GL_OVR_multiview2 : require
layout(num_views=${eyes}) in;
`).replace(/\bvoid\s+main\s*\(\s*(?:void\s*)?\)/g,'void firstEye()')+`
layout(std140) uniform SecondEye{highp mat4 secondLens;highp vec4 secondShift;};
void main(){
  firstEye();
  if(gl_ViewID_OVR==1u){
    highp vec4 seen=gl_Position;
    gl_Position=secondLens*seen;
    // The sky sits at the far end of the picture, the same for both eyes.
    if(seen.z<seen.w)gl_Position+=secondShift;
  }
}
`
}

// From a point in the left picture to the same point in the right one: a lens
// for its direction, and a shift for the space between the eyes.
const turn=new Matrix4(),lens=new Matrix4(),space=new Vector4()
export function secondEye(left,right,out=new Float32Array(20)){
  const e=turn.multiplyMatrices(right.matrixWorldInverse,left.matrixWorld).elements
  space.set(e[12],e[13],e[14],0).applyMatrix4(right.projectionMatrix)
  const straight=Math.abs(e[1])+Math.abs(e[2])+Math.abs(e[6])<1e-4
  e[12]=e[13]=e[14]=0
  if(straight){
    // Most headsets: both eyes look the same way. Depth stays as it was, to
    // the last digit, or the sky would fall behind the far end.
    const a=left.projectionMatrix.elements,b=right.projectionMatrix.elements,m=lens.identity().elements
    m[0]=b[0]/a[0];m[5]=b[5]/a[5]
    // Sideways position also depends on the distance, which is w.
    m[12]=a[8]*m[0]-b[8]
    m[13]=a[9]*m[5]-b[9]
  }else lens.multiplyMatrices(turn.premultiply(right.projectionMatrix),left.projectionMatrixInverse)
  out.set(lens.elements)
  out.set([space.x,space.y,space.z,space.w],16)
  return out
}

const extensionOf=gl=>gl.getExtension('OCULUS_multiview')||gl.getExtension('OVR_multiview2')
// Only the headset's own version of the extension smooths edges.
function attach(gl,ext,where,texture,samples){
  if(samples&&ext.framebufferTextureMultisampleMultiviewOVR)ext.framebufferTextureMultisampleMultiviewOVR(gl.FRAMEBUFFER,where,texture,0,samples,0,eyes)
  else ext.framebufferTextureMultiviewOVR(gl.FRAMEBUFFER,where,texture,0,0,eyes)
}
function layers(gl,format,width,height){
  const old=gl.getParameter(gl.TEXTURE_BINDING_2D_ARRAY),texture=gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D_ARRAY,texture)
  gl.texStorage3D(gl.TEXTURE_2D_ARRAY,1,format,width,height,eyes)
  gl.bindTexture(gl.TEXTURE_2D_ARRAY,old)
  return texture
}

// A small picture first, away from the headset: do both layers get their own
// side? A card that only says it can do this would leave everything black.
export function rehearse(gl,samples=4){
  const ext=extensionOf(gl)
  if(!ext)return false
  while(gl.getError());
  const colour=layers(gl,gl.RGBA8,8,8),depth=layers(gl,gl.DEPTH_COMPONENT24,8,8)
  const frame=gl.createFramebuffer(),look=gl.createFramebuffer(),program=gl.createProgram(),block=gl.createBuffer()
  const array=gl.createVertexArray(),shaders=[]
  try{
    gl.bindFramebuffer(gl.FRAMEBUFFER,frame)
    attach(gl,ext,gl.COLOR_ATTACHMENT0,colour,samples)
    attach(gl,ext,gl.DEPTH_ATTACHMENT,depth,samples)
    if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)return false
    for(const [kind,text] of [[gl.VERTEX_SHADER,twinShader(`#version 300 es
      void main(){gl_Position=vec4(vec2(gl_VertexID%2,gl_VertexID/2)*2.-1.,0.,1.)*vec4(.5,1.,1.,1.)-vec4(.5,0.,0.,0.);}`)],
      [gl.FRAGMENT_SHADER,'#version 300 es\nout lowp vec4 c;void main(){c=vec4(1.);}']]){
      const shader=gl.createShader(kind)
      shaders.push(shader)
      gl.shaderSource(shader,text);gl.compileShader(shader);gl.attachShader(program,shader)
    }
    gl.linkProgram(program)
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))return false
    // The left eye gets the left half, and the right eye the right half.
    const shift=new Float32Array(20)
    shift[0]=shift[5]=shift[10]=shift[15]=shift[16]=1
    gl.bindBufferBase(gl.UNIFORM_BUFFER,0,block)
    gl.bufferData(gl.UNIFORM_BUFFER,shift,gl.STATIC_DRAW)
    gl.disable(gl.SCISSOR_TEST);gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.disable(gl.STENCIL_TEST)
    gl.colorMask(true,true,true,true)
    gl.viewport(0,0,8,8)
    gl.clearColor(0,0,0,1)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.useProgram(program)
    gl.bindVertexArray(array)
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4)
    const seen=[],dot=new Uint8Array(4)
    gl.bindFramebuffer(gl.FRAMEBUFFER,look)
    for(let eye=0;eye<eyes;eye++){
      gl.framebufferTextureLayer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,colour,0,eye)
      for(const x of [1,6]){gl.readPixels(x,4,1,1,gl.RGBA,gl.UNSIGNED_BYTE,dot);seen.push(dot[0]>128?1:0)}
    }
    return !gl.getError()&&seen.join('')==='1001'
  }catch{return false}finally{
    gl.bindFramebuffer(gl.FRAMEBUFFER,null)
    gl.bindVertexArray(null);gl.useProgram(null);gl.bindBufferBase(gl.UNIFORM_BUFFER,0,null)
    for(const shader of shaders)gl.deleteShader(shader)
    gl.deleteProgram(program);gl.deleteBuffer(block);gl.deleteVertexArray(array)
    gl.deleteFramebuffer(frame);gl.deleteFramebuffer(look)
    gl.deleteTexture(colour);gl.deleteTexture(depth)
  }
}

/** Makes Three.js draw a session's pictures with both eyes at once. */
export class Twins{
  static ready(r){
    try{return rehearse(r.getContext())}catch{return false}finally{r.state.reset()}
  }
  constructor(r){
    this.r=r
    const gl=this.gl=r.getContext()
    this.ext=extensionOf(gl)
    this.frames=new Map()
    this.data=new Float32Array(20)
    this.block=gl.createBuffer()
    gl.bindBuffer(gl.UNIFORM_BUFFER,this.block)
    gl.bufferData(gl.UNIFORM_BUFFER,this.data.byteLength,gl.DYNAMIC_DRAW)
    this.hold()
    this.source=gl.shaderSource
    gl.shaderSource=(shader,text)=>this.source.call(gl,shader,isTwin(r.getRenderTarget())?twinShader(text):text)
    this.textures=r.setRenderTargetTextures
    r.setRenderTargetTextures=(target,colour)=>this.dress(target,colour)
    // Somewhere to get programs and shapes ready between two pictures.
    this.practice=new WebGLRenderTarget(8,8)
    this.practice.isXRRenderTarget=true
    this.sheet=layers(gl,gl.RGBA8,8,8)
    this.dress(this.practice,this.sheet)
  }
  // Three.js itself uses no uniform blocks, and a program reads the first one.
  hold(){this.gl.bindBufferBase(this.gl.UNIFORM_BUFFER,0,this.block)}
  // Gives a render target its two layers. The headset changes its picture
  // every time, among a few.
  dress(target,colour){
    const {gl,r,frames}=this
    if(!isTwin(target)){
      target.texture.colorSpace=twinSpace
      // The card settles the edges by itself, so Three.js must not.
      target.samples=0
      target.depthTexture=null
      r.properties.get(target).__boundDepthTexture=null
      target.twinDepth=layers(gl,gl.DEPTH_COMPONENT24,target.width,target.height)
    }
    if(!frames.has(colour)){
      const frame=gl.createFramebuffer()
      r.state.bindFramebuffer(gl.FRAMEBUFFER,frame)
      attach(gl,this.ext,gl.COLOR_ATTACHMENT0,colour,4)
      attach(gl,this.ext,gl.DEPTH_ATTACHMENT,target.twinDepth,4)
      frames.set(colour,{frame,depth:target.twinDepth})
    }
    r.properties.get(target).__webglFramebuffer=frames.get(colour).frame
    target.twinColour=colour
  }
  // One pass over the scene, with what either eye can see.
  render(scene,eye,both){
    const {gl,r}=this,pair=both.cameras,[left,right]=pair
    gl.bindBuffer(gl.UNIFORM_BUFFER,this.block)
    gl.bufferSubData(gl.UNIFORM_BUFFER,0,secondEye(left,right,this.data))
    both.cameras=[left]
    left.pair=both
    try{r.render(scene,eye)}finally{both.cameras=pair;left.pair=null}
  }
  // The depth has done its work. Don't let the card store it.
  finish(){this.gl.invalidateFramebuffer(this.gl.FRAMEBUFFER,[this.gl.DEPTH_ATTACHMENT])}
  close(){
    const {gl,r}=this
    if(!this.block)return
    gl.shaderSource=this.source
    r.setRenderTargetTextures=this.textures
    for(const {frame,depth} of this.frames.values()){gl.deleteFramebuffer(frame);gl.deleteTexture(depth)}
    gl.deleteTexture(this.sheet)
    gl.bindBufferBase(gl.UNIFORM_BUFFER,0,null)
    gl.deleteBuffer(this.block)
    this.block=null
  }
}
