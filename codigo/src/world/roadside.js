import {growSunflowers} from './sunflowers.js'
import {growVines} from './vineyard.js'
import {makeLagoon} from './razim.js'
import {cliffLight} from './cliffLight.js'
import {makeViaduct} from './viaduct.js'
import {makePassage} from './portals.js'
import { makeFurniture } from './furniture.js';
import { makeBuildings } from './buildings.js';
import { makeGallery } from './gallery.js';
import {makeKarst} from './karst.js'
import { makeCrossing, runningWater } from './stream.js';
import { makeCascade } from './cascade.js';
import { makeForestry } from './forestry.js';
import {makeStalls} from './stalls.js'

// Register the visible structures and physical obstacles in the same order
// when driving and in offline collision checks.
export function makeRoadside(w){
  const {track}=w
  if(track.layby)track.dress?.(w);
  else{
    makeFurniture(w);
    if(track.gallery&&!w.gorge)makeGallery(w);
    if(w.cascade)makeCascade(w);
    if(w.alpine)makeStalls(w);
    if(w.gorge){
      makeKarst(w);
      makePassage(w);
      makeViaduct(w);
      cliffLight(w);
      runningWater(w);
    }else if(track.bridge)makeCrossing(w);
    if(track.bridge&&w.forest)makeForestry(w);
    makeBuildings(w);
    if(w.steppe){
      makeLagoon(w);
      growSunflowers(w);
      growVines(w);
    }
  }
}
