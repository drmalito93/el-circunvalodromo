import {weatherProfiles as W} from '../climate.js'

// A race lets the driver choose the hour and the weather apart. The skies the
// avenue already has are used as they are, and the rest are mixed from them.
export {hours,weathers} from './rules.js'
const mist={rain:0,wetness:.3,slick:.5,standing:.15,overcast:.55,shaft:.05}
const skies={
  morning:{clear:W.circunvalar,rain:W.avenueShower,
    mist:{...W.circunvalar,...mist,name:'Morning mist',sun:1.6,sunColor:0xf4f2ea,sky:0xc9d3da,bounce:1.12,environment:.32,fog:0xb7bfc3,density:.0062,lamps:.7}},
  midday:{
    clear:{...W.circunvalar,name:'Midday sun',air:18,noon:true,sunAt:[-46,132,-38],sun:4.4,sunColor:0xfff7e8,sky:0xbfd6f7,bounce:1.3,fog:0xb8c8d8},
    rain:{...W.avenueShower,name:'Midday rain',noon:true,sunAt:[-46,132,-38],sun:1.55},
    mist:{...W.circunvalar,...mist,name:'Midday mist',noon:true,sunAt:[-46,132,-38],sun:1.9,sunColor:0xf7f6f0,sky:0xced7dc,bounce:1.16,environment:.35,fog:0xc0c7ca,density:.0048,lamps:.6}},
  sunset:{clear:W.avenueDusk,
    rain:{...W.avenueDusk,name:'Sunset rain',air:11,wetness:1,rain:.75,slick:.5,standing:.3,wind:2,sun:1.5,sunColor:0xffa968,sky:0x8a8ba6,bounce:.7,fog:0x857a7c,density:.0013,shaft:.08,lamps:1.6,overcast:.7},
    mist:{...W.avenueDusk,...mist,name:'Sunset mist',sun:1.7,sky:0x9a95ac,bounce:.76,fog:0x9b8178,density:.0056,lamps:1.5}},
  night:{clear:W.avenueNight,rain:W.avenueNightRain,
    mist:{...W.avenueNight,...mist,name:'Night mist',fog:0x23262d,density:.0062,lamps:3.2,overcast:1}}
}
export const skyOf=(hour,weather)=>(skies[hour]??skies.morning)[weather]??skies.morning.clear
