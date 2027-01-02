import {makeRoadside} from './roadside.js'
import {assetURL} from '../assetBytes.js'
import {makeSpectators} from './spectatorView.js'
import {crowdPlan} from '../spectators.js'
import {propMotion} from './propMotion.js';
import {Course} from '../scenery.js';
import * as THREE from 'three';
import { Details,random } from './core.js';
import { makeSky } from './sky.js';
import { makeGround } from './terrain.js';
import { makeRoad } from './road.js';
import { makeFlora } from './flora.js';
import {setPlantView} from './plantVisibility.js'
import { makeCableway } from './cableway.js';
import { makeCables } from './wire.js';
import { localWeather } from '../climate.js';
import { makeLampRig,receiveLamps } from './lamps.js';
import { sightLines } from './linesOfSight.js'
import {reflectionLayer} from './probe.js'
import {waterLayer} from './wetMirror.js'
import {MirrorDetail} from './mirrorDetail.js'
import {weld} from './weld.js'
import {detailOf,sceneReach,blockReach} from '../detail.js'
// What a driving mirror is too small to show: a mesh that looks tiny, or one of
// the distant ones that are made of tiny things. `distant` gives their reach.
export function speck({mesh,center,radius},eye){
  const gap=eye.distanceTo(center)-radius,{distant=Infinity}=mesh.userData
  return gap>distant||gap>0&&radius<.006*gap
}
export function createWorld(scene,track,climate=localWeather(track),{survey,stones,wood,trees,yards,faces,textures='full',weld:joined=false}={}) {
  const group=new THREE.Group();let chunks=[],welds=[];
  group.name='Stage '+track.name;
  scene.add(group);
  const loader=new THREE.LoadingManager().setURLModifier(assetURL);
  const ready=new Promise((resolve,reject)=>{
    loader.onLoad=resolve;
    loader.onError=()=>reject(new Error('A surface texture could not be decoded'));
  });
  loader.itemStart('stage');
  const w={
    track,scene,group,climate,loader,textures,survey,stones,wood,trees,yards,alpine:track.id==='balea',forest:track.id==='santa',
    gorge:track.id==='bicaz',steppe:track.id==='dobrogea',andes:!!track.andes,
    // The hills around Bogotá bring their own dirt, layer by layer.
    gravel:track.surface==='gravel'&&!track.andes,buildings:[],sightLines:[],mirrorDetail:new MirrorDetail(),
    shadowCentre:new THREE.Vector2(.5,.5),
    range:track.id==='balea'?1020:track.id==='santa'?365:track.id==='bicaz'?538:track.id==='dobrogea'?1230:track.andes?900:730,
    rand:random(track.length+961),
    put(mesh,range,always=false,mirrorRange=Infinity,block=false) {
      const bound=mesh.boundingSphere||mesh.geometry.boundingSphere;
      const reflected=mesh.layers.mask&((1<<reflectionLayer)|(1<<waterLayer))
      const nearSq=(mirrorRange+bound.radius)**2
      if(joined&&mesh.userData.visor)range=Math.min(range,mesh.userData.visor);
      const rooted=mesh.material.userData?.rooted;
      chunks.push({mesh,range,always,block,rooted,center:bound.center,radius:bound.radius,nearSq,reflected,cuts:joined&&!!mesh.userData.visor});
      mesh.matrixAutoUpdate=false;
      group.add(mesh);
    }
  };
  w.details=new Details(w);
  w.cables=makeCables(w);
  makeLampRig(w);
  makeSky(w);
  makeGround(w);
  w.course=new Course(w.ground,w.creek);
  w.course.paved=survey?.paved;w.course.traffic=survey?.traffic;
  makeRoad(w);
  makeRoadside(w);
  makeFlora(w);
  if(w.alpine)makeCableway(w);
  w.cables.finish();
  w.details.finish();
  if(!track.layby){
    w.course.crowd=crowdPlan(track,w.course);
    if(faces)makeSpectators(w,faces);
  }
  w.moveProps=propMotion(w.course);
  if(joined)({rest:chunks,welds}=weld(group,chunks));
  loader.itemEnd('stage');
  let blocked
  const unseen=[],eye=new THREE.Vector3()
  return {
    ready,
    receiveLamps:(shader,amount)=>receiveLamps(shader,w,amount),
    fitLighting:w.fitLighting,lamps:w.lampUniforms,shadowCentre:w.shadowCentre,
    blocked(eye,target){
      blocked??=sightLines(w)
      return blocked(eye,target)
    },
    track,ground:w.ground,
    course:w.course,
    reflectionFar:survey?4200:165,
    prepare(renderer){w.prepareWoodland?.(renderer)},
    capturing(enabled){
      w.captureSky(enabled);
      w.captureTrees(enabled);
    },
    rearView(enabled){
      if(enabled)w.shallows?.reset()
      w.captureTrees?.(enabled)
      if(enabled)w.mirrorDetail.enter()
      else w.mirrorDetail.leave()
      if(joined)return
      if(!enabled){
        for(const mesh of unseen)mesh.visible=true
        unseen.length=0
        return
      }
      // The glass is some 120 pixels tall. Whatever covers less than half a
      // dozen of them behind the car costs as much to draw as a tree by the road.
      for(const q of chunks){
        if(!q.mesh.visible||!speck(q,eye))continue
        q.mesh.visible=false
        unseen.push(q.mesh)
      }
    },
    paths:w.paths,
    // Tyre marks belong to one car. A split screen shows each driver's own.
    follow(paths){
      w.paths=paths
      paths?.show()
    },
    shallows:w.shallows,
    reflect(renderer,camera,s,quality,car,tier=0,showCar=true){
      w.shallows?.capture(renderer,w,camera,s,quality,car,tier,showCar);
    },
    update(s,dt,camera,quality,car,view,mode,lights){
      if(!view.excursion&&!view.field)w.paths?.update(s,view,view.lapStart);
      w.moveProps?.(view.wreckage,view.debris);
      w.disturbStream?.(view.excursion,view.time);
      w.moveRails?.(view.barriers,view.time);
      w.moveCrowd?.(camera,car,view,quality);
      w.updateSky?.();
      w.move?.(dt,view.rainClock);
      w.waveFlags?.(s,view.rainClock);
      w.aimLights(dt,car,view,mode,lights);
      w.updateWoodland?.(dt,camera,quality,view.rainClock,
        mode===2&&(view.excursion||view.field)?camera.position.distanceTo(car.position)-1.12:0);
      w.updateLawn?.(camera,quality);
      w.shallows?.reset();
      eye.copy(camera.position);
      const plants=setPlantView(w,camera,quality),{distance:far,cut=1}=detailOf(quality);
      const lod=sceneReach[far]*cut,block=blockReach[far]*cut;
      if(w.edge)w.edge.value=block;
      const reach=q=>(q.block?Math.min(q.range,block):q.range*(q.cuts?cut:1)*(q.always?1:q.rooted?plants:lod))+q.radius;
      for(const {mesh,parts} of welds){
        mesh.visible=false;
        // The cells of a block follow each other and share its reach.
        let q,near;
        for(const part of parts){
          if(part.q!==q){
            q=part.q;near=camera.position.distanceToSquared(q.center)<reach(q)**2;
            if(near)mesh.visible=true;
          }
          part.near=near;
        }
      }
      for(const q of chunks){
        const distance=camera.position.distanceToSquared(q.center);
        q.mesh.visible=distance<reach(q)**2;
        // Keep the entire skyline in both reflections. Only near-field
        // details have a shorter reach than the full-resolution scene.
        if(q.reflected&&q.nearSq!==Infinity){
          if(distance<q.nearSq)q.mesh.layers.mask|=q.reflected
          else q.mesh.layers.mask&=~q.reflected
        }
      }
    },
    dispose(){
      w.mirrorDetail.dispose()
      w.shallows?.dispose();
      w.cloudField?.dispose();
      w.cover?.dispose();
      w.scarp?.map.dispose();
      w.trackTextures?.dispose();
      w.disposeWoodland?.();
      const resources=new Set();
      w.disposeCrowd?.(resources);
      group.traverse(o=>{
        if(!o.isMesh&&!o.isPoints)return;
        resources.add(o.geometry);
        resources.add(o.material);
        if(o.material.map)resources.add(o.material.map);
        for(const tex of Object.values(o.material)){
          if(tex?.isTexture&&!tex.isRenderTargetTexture)resources.add(tex);
        }
        for(const uniform of Object.values(o.material.uniforms||{})){
          if(uniform?.value?.isTexture && uniform.value!==scene.environment && !uniform.value.isRenderTargetTexture)resources.add(uniform.value);
        }
        if(o.material.uniforms?.pattern)resources.add(o.material.uniforms.pattern.value);
        if(o.isInstancedMesh)resources.add(o);
      });
      for(const r of resources)r.dispose();
      scene.remove(group);
    }
  };
}
