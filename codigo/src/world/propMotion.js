import {Vector3 as V,Quaternion} from 'three'

// Preserve the large static batches. Only store vertex ranges for things
// that can break free. Copy the original vertices lazily, on first contact.
export function tagged(bucket,object,start,end){
  if(!object?.mass||start===end)return
  const list=bucket.parts??=[]
  const tail=list.at(-1)
  if(tail?.object===object&&tail.end===start)tail.end=end
  else list.push({object,start,end})
}
export function bindParts(mesh,bucket){
  if(!bucket.parts)return
  mesh.userData.loose=true
  for(const {object,start,end} of bucket.parts){
    const parts=object.parts??=[]
    parts.push({mesh,start,end})
  }
  // The bucket culling bounds remain valid for debris thrown several
  // metres beyond the intact sign or fence at the edge of a cell.
  mesh.geometry.boundingSphere.radius+=22
}

const v=new V()
const pose=new V(),rotation=new Quaternion()
function transform(object,body){
  if(body){
    rotation.copy(body.q).multiply(body.origin)
    pose.copy(body.x).sub(v.copy(body.start).applyQuaternion(rotation))
  }
  for(const piece of object.parts||[]){
    const {mesh,start,end}=piece
    const {position,normal}=mesh.geometry.attributes
    for(const attr of [position,normal]){
      if(!attr)continue
      const key=attr===position?'p':'n'
      const original=piece[key]??=attr.array.slice(start,end)
      if(!body)attr.array.set(original,start)
      else for(let j=0;j<original.length;j+=3){
        v.fromArray(original,j).applyQuaternion(rotation)
        if(attr===position)v.add(pose)
        v.toArray(attr.array,start+j)
      }
      attr.addUpdateRange(start,end-start)
      attr.needsUpdate=true
    }
  }
}

const empty=[]
export function propMotion(course){
  let previous=empty
  const flying=new Set()
  return (list=empty,moving=null)=>{
    if(list!==previous){
      for(const event of previous)if(!list.includes(event)){
        const o=course.objects[event.id]
        if(o?.parts)transform(o,null)
      }
      for(const event of list){
        const o=course.objects[event.id]
        if(o?.parts&&event.landed&&!previous.includes(event))transform(o,event.landed)
      }
      previous=list
    }
    // On a split screen each driver has their own debris. Put back what the
    // other one has in the air.
    for(const id of flying)if(!moving?.has(id)){
      flying.delete(id)
      const o=course.objects[id]
      if(o?.parts&&!list.some(event=>event.id===id))transform(o,null)
    }
    if(moving)for(const [id,b] of moving){
      flying.add(id)
      const o=course.objects[id]
      if(o?.parts)transform(o,b)
    }
  }
}
