import {tagged,bindParts} from './propMotion.js'
import {waterLayer} from './wetMirror.js';
import {timingGates} from './timingGate.js'
import {dressCircuit} from './circuit.js'
import * as T from 'three';
import {valleySide} from '../edges.js';
import {makeBarriers} from './barriers.js';
import {receiveLamps} from './lamps.js';
import { canvas, geometry, point } from './core.js';

const red='#ca291c', blue='#164e88', white='#f5f2e3',ink='#141c22';
const altitudeTiles=[14,15,2];

function signTexture(track) {
  function text(c,t,x,y,size,fill=ink) {
    c.font='900 '+size+'px Arial, sans-serif';
    c.textAlign='center';c.textBaseline='middle';c.fillStyle=fill;
    c.fillText(t,x,y,460);
  }
  return canvas(2048,1024,(ctx)=>{
    function plate(k,bg,draw){
      ctx.save();ctx.translate(k%4*512,Math.floor(k/4)*256);
      ctx.fillStyle=bg;ctx.fillRect(0,0,512,256);draw(ctx);ctx.restore();
    }
    for(let i=0;i<2;i++){
      const {andes}=track;
      plate(i,andes?'#f0b80e':white,c=>{
        c.fillStyle=andes?ink:red;
        if(i)c.transform(-1,0,0,1,512,0);
        c.beginPath();c.moveTo(64,0);c.lineTo(260,0);c.lineTo(454,128);
        c.lineTo(260,256);c.lineTo(64,256);c.lineTo(260,128);c.fill();
        c.lineWidth=7;c.strokeStyle='#36372e';c.strokeRect(4,4,504,248);
      });

      plate(4+i,andes?'#0d6a43':white,c=>{
        c.strokeStyle=andes?white:ink;c.lineWidth=10;c.strokeRect(9,9,494,238);
        const signs=track.id==='bicaz'?['Lacu Roșu','Bicaz-Chei']:track.id==='dobrogea'?['Tulcea','Agighiol']:andes?track.signs:['Mărișel','Măguri'];
        text(c,signs[i],256,140,Math.min(100,840/signs[i].length),andes?white:ink);
      });
      plate(6+i,blue,c=>{
        c.strokeStyle=white;c.lineWidth=8;c.strokeRect(10,10,492,236);
        text(c,i?'Păltiniș':'Bâlea Lac',255,137,94,white);
      });
    }
    plate(8,'transparent',c=>{
      c.scale(2,1);c.lineJoin='round';
      c.fillStyle=white;c.strokeStyle=red;c.lineWidth=20;
      c.beginPath();c.moveTo(128,18);c.lineTo(239,227);c.lineTo(17,227);
      c.closePath();c.fill();c.stroke();
      text(c,'!',128,157,137);
    });
    plate(9,'transparent',c=>{
      c.scale(2,1);c.fillStyle=white;c.strokeStyle=red;c.lineWidth=22;
      c.beginPath();c.arc(128,128,114,0,Math.PI*2);c.fill();c.stroke();
      text(c,'40',128,139,125);
    });
    if(track.id==='bicaz')plate(10,blue,c=>{
      c.strokeStyle=white;c.lineWidth=7;c.strokeRect(10,10,492,236);
      text(c,'Tunel',256,47,51,white);
      text(c,'Lacu Roșu',256,101,46,white);
      text(c,'Cheile Bicazului',256,151,47,white);
      text(c,'Lungime '+(track.gallery[1]-track.gallery[0])+' m',256,209,43,white);
    });
    for(const [i,tile] of altitudeTiles.entries())plate(tile,white,c=>{
      c.fillStyle=red;c.fillRect(0,0,512,78);
      c.save();c.scale(2.4,1);text(c,'7C',107,44,68,white);
      text(c,1800+i*50,107,147,83);text(c,'m',107,220,53);c.restore();
    });
    for(let i=0;i<2;i++)plate(12+i,white,c=>{
      c.fillStyle=red;c.fillRect(0,0,512,75);
      c.save();c.scale(2,1);text(c,'SECTOR',128,43,50,white);
      text(c,String(i+1),128,173,170);c.restore();
    });
  },false);
}

function plates(w){
  w.sightLines=[];
  const pos=[],idx=[],uv=[],signs={};
  let pole;
  function put(p,d,lift,width,height,tile,post=true,r=0){
    const c=point(p,d,lift,r);
    const shaped=tile===8||tile===9;
    if(post){
      w.sightLines.push({x:c.x,z:c.z,heading:p.heading,width});
      const rear=point(p,d,lift,r+.096),h=w.ground(rear.x,rear.z);
      // Several warning plates can share one mast.
      if(!pole||Math.hypot(pole.x-rear.x,pole.z-rear.z)>.02){
        pole=w.course?.post({x:rear.x,z:rear.z,y:h},.05,c.y-h+height*.5,'sign',19+width*height*5,732);
      }
      if(pole){
        pole.faceWidth=Math.max(pole.faceWidth||0,width);
        pole.h=Math.max(pole.h,c.y-h+height*.5);
      }
      w.details.active=pole;
      w.details.box([rear.x,(c.y+h)*.5-.12,rear.z],.065,c.y-h+.35,.065,p.heading,0x959892);
      if(!shaped)w.details.box(point(p,d,lift,r+.036),width,height,.058,p.heading,0x737774);
      for(const sign of shaped?[]:[-1,1]){
        w.details.box(point(p,d,lift+height*.36*sign,r+.074),width*.87,.034,.022,p.heading,0x999b98);
        w.details.box(point(p,d,lift+height*.36*sign,r-.004),.015,.015,.013,p.heading,0x999c99);
      }
    }
    const a=tile%4,b=3-Math.floor(tile/4),k=pos.length/3;
    for(const [x,y] of [[0,0],[1,0],[1,1],[0,1]]){
      const u=(x-.5)*width;
      pos.push(c.x+u*Math.cos(p.heading),c.y+(y-.5)*height,c.z+u*Math.sin(p.heading));
      uv.push((a+.009+.982*x)*.25,(b+.016+.968*y)*.25);
    }
    idx.push(k,k+1,k+2,k,k+2,k+3);
    tagged(signs,w.details.active,k*3,pos.length);
    w.details.active=null;
  }
  function finish(){
    const tex=globalThis.document?.createElement?signTexture(w.track):null;
    const mat=new T.MeshLambertMaterial({map:tex,side:T.DoubleSide,alphaTest:.49});
    mat.onBeforeCompile=shader=>receiveLamps(shader,w,1.9);
    const mesh=new T.Mesh(geometry(pos,idx,null,uv),mat);
    bindParts(mesh,signs);
    mesh.userData.obstacle=true;
    mesh.castShadow=false;mesh.receiveShadow=true;
    mesh.layers.enable(waterLayer);
    w.group.add(mesh);
  }
  return {put,finish};
}

export function makeFurniture(w) {
  const {track,forest,alpine,details:m}=w;
  const half=track.width/2;
  const sign=plates(w);
  timingGates(w);
  if(track.circuit)dressCircuit(w);
  if(!track.circuit)for(let i=0;i<track.splits.length;i++){
    const p=track.sample(track.splits[i]);
    sign.put(p,(track.edge?.(p.s,1)??half)+1.04,1.44,.65,.82,12+i);
  }
  // The avenue comes with its own signs, chevrons and barriers.
  if(w.andes)return sign.finish();
  makeBarriers(w);
  if(alpine){
    sign.put(track.sample(48),half+1.5,2.04,2.3,.77,6);
    if(track.gallery){
      const p=track.sample(track.gallery[0]-38);
      sign.put(p,half+1.31,1.52,.88,.88,9);
      sign.put(p,half+1.31,2.5,1.03,1.03,8);
    }
    for(let s=81;s<track.length;s+=47){
      if(track.falls&&Math.abs(s-track.falls)<11)continue;
      if(track.gallery&&s>track.gallery[0]-1&&s<track.gallery[1]+1)continue;
      const p=track.sample(s);
      // Red snow poles mark the cut even above the tree line.
      const edge=-valleySide(s)*(half+.99);
      m.active=w.course?.post(point(p,edge),.046,1.89,'post',6,151);
      m.box(point(p,edge,.84),.067,2,.067,p.heading,0xc4bda9);
      m.box(point(p,edge,1.68),.07,.42,.07,p.heading,0xb32818);
      m.active=null;
    }
    for(const [i,tile] of altitudeTiles.entries()){
      const altitude=1800+50*i;
      const p=track.points.find(a=>a.y+track.startAltitude>altitude);
      if(!p) continue;
      const d=half+.93;
      m.active=w.course?.box(point(p,d),.475,.34,.935,p.heading,'stone',140,5000);
      m.box(point(p,d,.35),.47,1.12,.33,p.heading,0xdedbc8);
      m.box(point(p,d,.84),.475,.19,.34,p.heading,0xae3020);
      sign.put(p,d,.55,.457,.76,tile,false,-.181);
    }
  } else if(w.steppe){
    sign.put(track.sample(48),half+1.77,1.81,2.34,.81,4);
    sign.put(track.sample(2647),half+1.68,1.81,2.47,.85,5);
  } else if(w.gorge){
    sign.put(track.sample(54),half+1.67,1.91,2.6,.89,4);
    sign.put(track.sample(278),half+1.53,1.87,2.03,1.32,10);
    sign.put(track.sample(300),half+1.05,1.65,.85,.85,9);
    sign.put(track.sample(2976),half+1.67,1.91,2.6,.89,5);
  } else if(forest){
    sign.put(track.sample(53),half+1.5,1.71,2.3,.77,7);
  } else {
    sign.put(track.sample(66),half+1.67,1.91,2.6,.89,4);
    sign.put(track.sample(1680),half+1.67,1.91,2.6,.89,5);
  }
  for(let s=34-4*(forest?34:22);s<track.length+116;s+=forest?34:22){
    if(w.gorge&&((s>235&&s<334)||(s>1170&&s<2881)))continue;
    if(s<34&&s>-31||s>track.length-12&&s<track.length+29)continue;
    if(track.falls&&Math.abs(s-track.falls)<13)continue;
    if(track.gallery&&s>track.gallery[0]-1&&s<track.gallery[1]+1)continue;
    if(track.bridge&&s>track.bridge[0]-6&&s<track.bridge[1]+6)continue;
    const p=track.sample(s);
    for(const side of alpine?[-valleySide(s)]:[-1,1]){
      const d=(half+(forest?1.07:.89))*side;
      if(w.hamlet){
        const q=point(p,d);
        if(w.hamlet.clear(q.x,q.z,1.19))continue;
      }
      m.active=w.course?.post(point(p,d),.077,.864,'post',9,241);
      m.box(point(p,d,.342),.135,1.05,.094,p.heading,0xe5e4d7);
      m.box(point(p,d,.642),.141,.272,.098,p.heading,0x252928);
      m.box(point(p,d,.64,-.054),.08,.099,.022,p.heading,side===1?0xc52616:0xe3e0cf);
      m.active=null;
    }
  }
  for(const n of track.notes) {
    if(n.severity>4&&!n.hairpin)continue;
    const side=n.dir==='left'?1:-1;
    const howMany=n.hairpin?6:n.severity<3?4:2;
    for(let k=0;k<howMany;k++){
      const p=track.sample(n.s+n.len*(.19+.57*k/(howMany-1)));
      const d=side*(half+(alpine?1.35:1.55));
      sign.put(p,d,1.43,.68,.78,side===1?1:0);
    }
    if(n.hairpin)sign.put(track.sample(n.s-32),half+1.13,1.37,.74,.72,8);
  }
  sign.finish();
}
