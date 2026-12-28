import {DataTexture,RGBAFormat,LinearSRGBColorSpace,LinearFilter} from 'three'
import {HDRLoader} from 'three/addons/loaders/HDRLoader.js'
import {assetBytes} from './assetBytes.js'

// Keep the orientation, half-float data and filtering of HDRLoader.load().
export async function lightingMap(url){
  const bytes=await assetBytes(url,'Lighting map could not be loaded')
  const {data,width,height,type}=new HDRLoader().parse(bytes)
  const map=new DataTexture(data,width,height,RGBAFormat,type)
  map.colorSpace=LinearSRGBColorSpace
  map.minFilter=map.magFilter=LinearFilter
  map.flipY=true
  map.needsUpdate=true
  return map
}
