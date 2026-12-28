import {tau} from '../dacia1300/extSurface.js'
import {iron,bright,rubber,galvanised,casting,graphite,alloy,enamel,brass,red,cavity} from '../dacia1300/machining.js'

const sides=[-1,1]
const fuel=alloy(0xc5ac78,.388,.02),loom=alloy(0x293848,.42,.009)
const steel=alloy(0x7d7772,.407,.74),zinc=alloy(0xa6a692,.412,.616)

// Summer/winter air flap and crank case breather on the later 1.4.
export function airFlap(b){
  b.cyl(graphite,[.243,.683,-1.75],.048,.062,'z',24)
  b.pipe(iron,[[.237,.662,-1.746],[.242,.576,-1.724],[.252,.543,-1.624]],.029,17,14)
  b.pipe(rubber,[[.172,.719,-1.499],[.124,.718,-1.45],[.086,.754,-1.512],[.048,.746,-1.533]],.01,17,9)
  b.rod(galvanised,[.245,.725,-1.748],[.217,.735,-1.708],.005)
  for(let i=0;i<9;i++)b.ring(graphite,[.244,.64-i*.009,-1.744+i*.003],.031,.003)
}

// 1971 1100 S, twin downdraught venturis on the right of the block
// before the power unit is turned around and installed behind the seats.
export function weber(b,x,z){
  const c=x+.044
  b.box(zinc,[c,.678,z],[.121,.081,.109],.01)
  b.box(casting,[c,.713,z],[.129,.017,.127],.005)
  for(const s of sides){
    b.cyl(brass,[c+s*.023,.717,z],.018,.044,'y',18)
    b.cyl(zinc,[c+s*.023,.731,z],.021,.011,'y',18)
    b.cyl(brass,[c+.061,.689,z+s*.031],.009,.025,'x',9)
    b.bolt([c+s*.042,.724,z-.05],.006)
  }
  b.cyl(galvanised,[c-.071,.676,z],.031,.008,'x',16)
  b.pipe(fuel,[[c+.07,.692,z+.041],[c+.081,.647,z+.11],[.24,.598,-1.197],[.194,.509,-1.236]],.005)
  const a=c+.024
  b.cyl(iron,[a,.724,z],.131,.014,'y',42)
  b.cyl(enamel,[a,.755,z],.128,.061,'y',42)
  b.cyl(enamel,[a,.785,z],.13,.011,'y',42,.109)
  b.ring(graphite,[a,.779,z],.131,.004,'y',44)
  b.ring(iron,[a,.792,z],.089,.003,'y',34)
  b.cyl(galvanised,[a,.794,z],.015,.009,'y',18)
  b.bolt([a,.801,z],.008,'y',brass,true)
  b.rod(iron,[a-.019,.804,z-.006],[a+.02,.804,z+.005],.004)
  b.pipe(enamel,[[a,.75,z+.054],[a+.068,.751,-1.329],[a+.136,.741,-1.244]],.032,22,14)
  b.cyl(cavity,[a+.138,.74,-1.24],.03,.007,'z',18)
  b.pipe(loom,[[.054,.726,-1.409],[.071,.779,-1.37],[.14,.757,-1.363],[.191,.752,-1.438]],.009,21,9)
  for(let i=0;i<3;i++){
    const a0=i*tau/3-.13,pt=[a+.129*Math.cos(a0),.761,z+.129*Math.sin(a0)]
    b.box(galvanised,pt,[.009,.054,.017],.003,[0,-a0,0])
    b.cyl(iron,pt,.008,.021,[Math.PI*.5,-a0,0],9)
  }
}

// 106-10 throttle body, idle motor, terminal block and moulded intake.
export function centralInjection(b,x,z){
  b.cyl(casting,[x,.685,z],.058,.096,'y',24)
  for(const s of sides){
    b.box(graphite,[x+.058,.677,z+s*.024],[.054,.044,.038],.006)
    b.box(iron,[x,.713,z+s*.055],[.096,.034,.023],.007)
    b.bolt([x+.029,.733,z+.054*s],.006,'y',bright,true)
    b.pipe(rubber,[[x+.081,.682,z+.026*s],[.281,.631,z+.032*s],[.335,.598,-1.316+.01*s],
      [.275,.634,-1.049+.01*s]],.006,23,8)
  }
  b.cyl(enamel,[x-.057,.678,z+.03],.021,.081,'z',16)
  b.cyl(brass,[x-.057,.678,z+.068],.022,.013,'z',15)
  b.cyl(red,[x,.731,z],.02,.024,'y',14)
  b.cyl(graphite,[x,.752,z],.064,.049,'y',26)
  b.ring(iron,[x,.733,z],.064,.004)
  b.cyl(rubber,[x,.776,z],.052,.008,'y',28)
  b.pipe(rubber,[[x+.032,.748,z],[x+.062,.753,z],[.272,.722,z],[.318,.72,z]],.039,18,16)
  b.cyl(galvanised,[.278,.722,z],.041,.014,'x',26)
  b.box(graphite,[.34,.687,-1.484],[.164,.146,.309],.028)
  b.box(iron,[.34,.717,-1.484],[.174,.017,.314],.007)
  b.box(enamel,[.34,.749,-1.484],[.172,.052,.311],.018)
  for(let i=0;i<6;i++)b.box(graphite,[.282+.023*i,.775,-1.511],[.009,.008,.203],.004)
  b.box(steel,[.34,.775,-1.371],[.113,.003,.035],.001)
  for(const s of sides)for(const d of sides){
    const c=[.34+s*.085,.723,-1.485+d*.095]
    b.box(galvanised,c,[.008,.044,.022],.001)
    b.cyl(iron,c,.008,.026,'z',9)
  }
  b.pipe(graphite,[[.339,.687,-1.622],[.367,.681,-1.68],[.381,.664,-1.742],[.307,.659,-1.788]],.036,19,13)
  b.pipe(rubber,[[.057,.733,-1.423],[.104,.754,-1.411],[.141,.732,-1.396],[.216,.706,-1.439],[.266,.707,-1.482]],.012,18,8)
  b.pipe(loom,[[x,.698,z+.04],[.154,.701,-1.38],[.189,.678,-1.265],[.407,.717,-1.136]],.009,24,7)
  b.bolt([.207,.579,-1.353],.011,'x',brass)
}
