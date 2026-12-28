import {estimate} from './damage.js'

// The tyre model works in bar. Drivers read their gauges in PSI.
const psi=14.5038
const tyres=['Front left','Rear left','Front right','Rear right']
function corner(t,c,i){
  const leak=c.puncture>.001
  const toe=Math.abs(c.toe)>.001||Math.abs(c.bend)>.003
  const mark=c.arm>=.99?'Collapsed':c.joint>=.99?'Driveshaft':c.hose>.84?'Brake hose':leak&&c.air<.49?'Flat':leak?'Puncture':toe?'Bent hub':c.rim>.21?'Bent rim':c.damper>.045?'Damper':''
  return `<div class="tyreReport${mark?' fault':''}">
    <small>${tyres[i]}</small>
    <strong>${(t.pressure*psi).toFixed(1)} <i>PSI</i></strong>
    <span>${mark||Math.round(t.skin)+'°C'}</span>
  </div>`
}
const reading=(name,value,bad=false)=>`<div${bad?' class="fault"':''}><small>${name}</small><b>${value}</b></div>`
export function inspection(v){
  const c=v.condition
  const work=estimate(c)
  return `<aside class="inspection">
    <h3>Car condition<span>${v.litres.toFixed(1)} L</span></h3>
    <div class="tyreMap">${[0,2,1,3].map(i=>corner(v.tyres[i],c.corners[i],i)).join('')}</div>
    <div class="cooling">
      ${reading('Coolant',Math.round(c.coolant*100)+'%',c.radiator>.01)}
      ${reading('Water',Math.round(c.temperature)+'°C',c.temperature>101)}
      ${reading('Power',Math.round(c.power*100)+'%',c.power<.98)}
      ${reading('Front discs',Math.round(Math.max(v.tyres[0].rotor,v.tyres[2].rotor))+'°C',v.tyres[0].fade>.09||v.tyres[2].fade>.09)}
      ${reading('Oil',Math.round(c.oil*100)+'%',c.sump>.01||c.pressure<.56)}
      ${reading('Brakes',Math.round(100-c.corners.reduce((n,w,i)=>n+w.hose*(i%2?16:34),0))+'%',c.corners.some(w=>w.hose>.04))}
    </div>
    ${c.failure?`<section class="workSheet dead">
      <p>Beyond roadside repair</p>
      <small>${v.track.name} · ${(v.s/1000).toFixed(2)} km. Restart this stage to return to the start in its original condition.</small>
    </section>`:work.length?`<section class="workSheet">
      ${work.map(([name,time])=>`<p><span>${name}</span>+${time} s</p>`).join('')}
      <small>Service returns the car to the road. Dents remain.</small></section>`:''}
  </aside>`
}
