import * as T from 'three'
import {group,mesh,block} from '../dacia1300/cabParts.js'
import {finishes} from './upholstery.js'
import {common} from './interior.js'

/** The switch of the exhaust brake: a chrome toggle with a red lamp over it.
 * The cockpit moves it by its names. `deep` is the housing behind it, in metres,
 * where the dash falls away. */
export function chokeSwitch(parent,at,tilt=0,deep=0){
  const m=finishes({...common(),chrome:{color:0xd5d8da,roughness:.16,metalness:.92}})
  const o=group(parent,...at,tilt)
  o.name='ahogo'
  o.scale.setScalar(1.35)
  block(o,m.metal,.026,.050,.006,0,.004,0,.003);block(o,m.black,.021,.045,.006,0,.004,.002,.003)
  if(deep)block(o,m.black,.025,.049,deep/1.35,0,.004,-deep/2.7,.003)
  const lamp=mesh(o,new T.SphereGeometry(.0052,16,10),new T.MeshStandardMaterial({name:'Car testigo ahogo',color:0x7a1009,emissive:0xff2a12,emissiveIntensity:0,roughness:.3}),0,.018,.005)
  lamp.name='ahogo lamp'
  const toggle=group(o,0,-.004,.004)
  toggle.name='ahogo toggle'
  mesh(toggle,new T.CylinderGeometry(.0034,.0024,.022,14).translate(0,.011,0),m.chrome,0,0,0,Math.PI/2)
}
