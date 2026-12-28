import {clamp} from './stages.js'
import {smooth} from './surface.js'

// Two temperature nodes for the tyre, plus the disc or drum. Simulated
// pre-stage road miles leave the tread slightly warmer than ambient.
// Casing gas uses absolute pressure, exposed gauge readings use bar.
export function coldWheel(c,weather,i,old){
  const air=weather?.air??18
  const road=c.tyreWidth<.17
  const cold=c.coldPressure?.[i%2]??(road?1.7:(i%2===0?1.88:1.75))
  return {
    rearDisc:c.rearDiscs&&i%2===1,
    ambient:air,pressure:old?.pressure??cold,nominal:cold,
    skin:old?.skin??air+7,core:old?.core??air+4,
    rotor:old?.rotor??air+11,fade:old?.fade??0,wear:old?.wear??0,
    pressureRatio:old?.pressureRatio??1,compound:old?.compound??1,
    brakeWork:0,slipWork:0
  }
}

// Rolling losses heat the carcass. Sliding on a locked wheel heats the
// tread, while braking a turning wheel puts heat into the disc instead.
// All energies are in joules, conductances in W/K, temperature in °C.
export function heatWheel(t,dt){
  const speed=Math.hypot(t.vx,t.vy)
  const spin=Math.abs(t.speed)
  const wet=t.wet*.37+t.water*.63
  const disc=t.front||t.rearDisc
  const rotorCap=disc?2180:2950
  const ventilation=(disc?11:6)+speed*(disc?1.45:.66)+wet*23
  const casingFlow=(t.skin-t.core)*76
  const transfer=1.18*(t.rotor-t.core)
  const airFlow=(7+speed*.79+wet*(92+speed*3.1))*(t.skin-t.ambient)
  const rolling=.011*t.load*spin
  const tread=Math.min(t.slipWork,87000)*(.52-.16*t.loose)
  const brakeHeat=.86*t.brakeWork
  t.skin=clamp(t.skin+dt*(tread-casingFlow-airFlow)/1620,t.ambient,230)
  t.core=clamp(t.core+dt*(rolling+casingFlow+transfer-(7+.65*speed)*(t.core-t.ambient))/8850,t.ambient,162)
  t.rotor=clamp(t.rotor+dt*(brakeHeat-transfer-ventilation*(t.rotor-t.ambient))/rotorCap,t.ambient,790)
  t.fade=disc?.34*smooth(293,553,t.rotor):.45*smooth(200,406,t.rotor)
  t.wear=clamp(t.wear+tread*dt*(1+.82*t.loose+smooth(86,146,t.skin))/19700000,0,1)
  t.pressure=((t.nominal+1.013)*(273.15+t.core)/(277.15+t.ambient)-1.013)*(t.air??1)
  t.pressureRatio=t.pressure/t.nominal
  t.compound=(.953+.059*smooth(2,35,t.skin)-.18*smooth(86,162,t.skin))*(1-.22*t.wear)
}
