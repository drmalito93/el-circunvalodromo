// Engines computed from their own firing order, for cars whose character the
// recorded four-cylinder bank cannot give. No recordings are involved. Each
// loop holds whole four-stroke cycles and starts on cylinder one, so every
// band and stem of an engine stays in step.
export const synthRate=24000
export const stems=['pipe','block','breath']
const tau=2*Math.PI

// fire: crank degree of each power stroke, in firing order.
// exhaust: strength of each cylinder's pulse at the tailpipe and its delay (ms)
// through the manifold. Unequal branches give the beat between firings.
// Modes are [Hz, decay in s, level]. They belong to iron, pipe and air of a
// fixed size, so they are filters in the audio graph and never follow the revs.
export const engines={
  // Mercedes OM617: indirect injection, five cylinders, 1-2-4-5-3. The odd
  // count never pairs up, which leaves a rolling half-order beat. The sharp
  // pressure rise rings the iron block on every firing.
  om617:{
    diesel:true,fire:[0,144,288,432,576],bands:[720,1050,1500,2150,3050,4300],
    exhaust:[[1,0],[.78,.9],[1.13,2.1],[.86,1.5],[1.07,.5]],
    pulse:{rise:.0011,fall:.0062,scatter:.07,rough:.2},
    pipe:[[52,.022,.62],[98,.016,1],[171,.011,.95],[292,.007,.75],[520,.004,.5],[840,.0022,.25]],
    knock:{level:[1,.82,1.1,.9,1.03],scatter:.24,jitter:1.1,burst:.0016,lead:9},
    block:[[410,.0042,.4],[690,.0034,.6],[1130,.0022,.85],[1720,.0015,1],[2480,.001,.85],[3650,.0007,.6],[5400,.0004,.3]],
    ticks:{count:10,level:.13},
    fan:{blades:16,level:.05},
    breath:[[150,.012,.6],[430,.004,.5],[1250,.0012,.5]]
  },
  // Mercedes OM646: the common-rail four of the vans, 1-3-4-2. A pilot shot
  // softens each blow, so the knock is short and high over a dull hum, and the
  // turbo sings above it. By ear, with no recording to measure against.
  om646:{
    diesel:true,fire:[0,180,360,540],bands:[740,1070,1550,2150,3000,4100],
    exhaust:[[1,0],[.90,.7],[1.06,.3],[.94,1.1]],
    pulse:{rise:.0012,fall:.0058,scatter:.05,rough:.17},
    pipe:[[58,.02,.7],[108,.015,1],[176,.0105,.95],[288,.007,.75],[470,.0042,.5],[780,.0023,.25]],
    knock:{level:[1,.92,1.05,.96],scatter:.17,jitter:.7,burst:.0013,lead:7},
    block:[[430,.0040,.4],[760,.0030,.65],[1240,.0021,.85],[1850,.0014,.85],[2700,.0009,.65],[3900,.0006,.4]],
    ticks:{count:8,level:.10},
    fan:{blades:11,level:.06},
    breath:[[170,.010,.6],[460,.0036,.5],[1300,.0012,.45]],
    turbo:{hz:2900,level:.045}
  },
  // Isuzu 4HF1: a big truck four, 1-3-4-2, direct injection and no turbo. Each
  // litre-sized cylinder lands as a separate blow at idle, with a hard, low
  // knock from the bowl in the piston and a wide fan on the crankshaft.
  isuzu4hf1:{
    diesel:true,fire:[0,180,360,540],bands:[640,900,1250,1720,2350,3100],
    exhaust:[[1,0],[.82,1.1],[1.1,.4],[.9,1.9]],
    pulse:{rise:.0013,fall:.0085,scatter:.08,rough:.24},
    pipe:[[41,.027,.75],[76,.02,1],[128,.013,1],[214,.0085,.8],[372,.005,.55],[610,.0026,.3]],
    knock:{level:[1,.86,1.12,.93],scatter:.26,jitter:1.2,burst:.0021,lead:10},
    block:[[290,.0052,.6],[540,.004,.85],[880,.0027,1],[1420,.0017,.95],[2150,.0011,.7],[3300,.0007,.45]],
    ticks:{count:8,level:.16},
    fan:{blades:9,level:.2},
    breath:[[96,.018,.8],[240,.008,.7],[640,.0026,.5]]
  },
  // International DT 466: a straight six with wet liners, 1-5-3-6-2-4, and a
  // turbocharger. Tuned to the levels measured in a recording of one at work:
  // six even blows, their second harmonic well over the first, a dry rattle
  // above it and, with the pedal up, the whine of the gearbox behind it.
  dt466:{
    diesel:true,fire:[0,120,240,360,480,600],bands:[700,960,1280,1680,2140,2620],
    exhaust:[[1,0],[.95,.15],[1.03,.05],[.97,.3],[1.02,.2],[.96,.35]],
    pulse:{rise:.0006,fall:.0034,scatter:.05,rough:.22},
    pipe:[[36,.028,.42],[68,.02,.5],[118,.011,.3],[205,.0075,1.35],[262,.0062,1.5],[420,.004,1.1],[560,.003,1.25],[880,.002,1.2]],
    knock:{level:[1,.93,1.06,.95,1.03,.92],scatter:.2,jitter:.9,burst:.0018,lead:9},
    block:[[230,.0062,.4],[470,.0042,1],[760,.003,1.1],[1050,.0022,1.1],[1600,.0014,.6],[2550,.0011,1.3],[3300,.0007,.5]],
    ticks:{count:12,level:.16},
    fan:{blades:8,level:.24},
    breath:[[205,.009,.7],[480,.0035,.7],[900,.002,.6]],
    turbo:{hz:2350,level:.05},
    whine:{order:25,side:3,level:.26}
  },
  // Toyota 1GD: a 2.8 common-rail four, 1-3-4-2. The pilot injections take the
  // edge off the knock, but the big pistons still land one by one: a deep, gruff
  // drone with uneven branches, iron under the clatter and little whistle.
  toyota1gd:{
    diesel:true,fire:[0,180,360,540],bands:[720,1040,1480,2100,2950,4100],
    exhaust:[[1,0],[.79,1.4],[1.14,.3],[.86,2.1]],
    pulse:{rise:.0012,fall:.0092,scatter:.1,rough:.3},
    pipe:[[39,.029,.85],[70,.022,1],[112,.0155,1],[182,.0105,1.15],[298,.0066,1.15],[470,.0040,.85],[760,.0024,.4]],
    knock:{level:[1,.84,1.13,.91],scatter:.25,jitter:1.1,burst:.0019,lead:9},
    block:[[215,.0062,.6],[440,.0046,.95],[760,.0031,1],[1240,.0019,.9],[1950,.0012,.65],[3100,.0007,.35]],
    ticks:{count:8,level:.12},
    fan:{blades:9,level:.14},
    breath:[[92,.018,.8],[230,.0085,.75],[620,.0026,.45]],
    turbo:{hz:2500,level:.03}
  },
  // The 4HK1 of the later N series: common rail, so the knock is softer and
  // more even than that of the 4HF1, with a turbo that is heard over it.
  isuzu4hk1:{
    diesel:true,fire:[0,180,360,540],bands:[620,870,1190,1610,2140,2800],
    exhaust:[[1,0],[.90,.7],[1.05,.3],[.94,1.1]],
    pulse:{rise:.0014,fall:.0078,scatter:.055,rough:.19},
    pipe:[[38,.028,.8],[70,.021,1.05],[118,.014,.95],[196,.0088,.85],[345,.005,.6],[570,.0026,.35]],
    knock:{level:[1,.92,1.05,.96],scatter:.17,jitter:.8,burst:.0017,lead:8},
    block:[[260,.0054,.6],[500,.0041,.9],[820,.0028,1],[1350,.0017,.85],[2050,.0011,.6],[3150,.0007,.35]],
    ticks:{count:16,level:.12},
    fan:{blades:9,level:.23},
    breath:[[104,.017,.75],[260,.0075,.75],[690,.0025,.55]],
    turbo:{hz:2550,level:.075}
  },
  // Volvo D5F of the hybrid buses, helped by an electric motor on the same shaft:
  // a quiet four with common rail, and the song of the motor over it.
  d5f:{
    diesel:true,fire:[0,180,360,540],bands:[600,830,1130,1500,1950,2450],
    exhaust:[[1,0],[.93,.5],[1.04,.2],[.96,.8]],
    pulse:{rise:.0014,fall:.0070,scatter:.05,rough:.15},
    pipe:[[42,.026,.7],[78,.019,1],[132,.013,.9],[215,.008,.75],[370,.0046,.5],[600,.0025,.28]],
    knock:{level:[1,.94,1.04,.97],scatter:.15,jitter:.7,burst:.0016,lead:8},
    block:[[290,.0050,.5],[560,.0038,.75],[900,.0026,.8],[1450,.0016,.65],[2200,.0010,.45],[3300,.0006,.25]],
    ticks:{count:16,level:.08},
    fan:{blades:9,level:.16},
    breath:[[115,.016,.7],[280,.007,.7],[720,.0024,.5]],
    turbo:{hz:2700,level:.05},
    motor:{order:24,side:2,level:.17}
  },
  // The 4HF1 again, in a tuner's hands: a turbo, more fuel and an open stack.
  isuzu4hf1t:{
    diesel:true,fire:[0,180,360,540],bands:[640,900,1250,1720,2350,3100],
    exhaust:[[1,0],[.82,1.1],[1.1,.4],[.9,1.9]],
    pulse:{rise:.0013,fall:.0085,scatter:.11,rough:.31},
    pipe:[[39,.03,.85],[72,.023,1.1],[122,.015,1.05],[214,.0085,.8],[372,.005,.55],[610,.0026,.3]],
    knock:{level:[1,.86,1.12,.93],scatter:.26,jitter:1.2,burst:.0021,lead:10},
    block:[[290,.0052,.6],[540,.004,.85],[880,.0027,1],[1420,.0017,.95],[2150,.0011,.7],[3300,.0007,.45]],
    ticks:{count:8,level:.16},
    fan:{blades:9,level:.2},
    breath:[[96,.018,.8],[240,.008,.7],[640,.0026,.5]],
    turbo:{hz:2350,level:.095}
  },
  // Detroit Diesel 8.2 "Fuel Pincher": a four-stroke diesel V8 with a turbo,
  // 1-8-4-3-6-5-7-2. Its order is that of the small-block, so the banks
  // still come unevenly, but the turbine rounds them into a tight, gruff roll.
  // It has no pump line: the camshaft works an injector on every cylinder
  // through rockers, for a quick, dry clatter that the iron passes on. The
  // stack drones low, and the turbo whistles over it when the engine pulls.
  detroit82:{
    diesel:true,fire:[0,90,180,270,360,450,540,630],bands:[690,930,1260,1700,2280,3000],
    exhaust:[[.95,2.2],[1.14,.1],[.84,.5],[.98,2],[1.09,.3],[1,2.5],[.76,2.8],[1.04,.4]],
    pulse:{rise:.0014,fall:.0082,scatter:.06,rough:.2},
    pipe:[[38,.029,.75],[72,.022,1],[119,.015,1],[196,.0095,.95],[335,.0058,.75],[575,.003,.45]],
    knock:{level:[1,.86,1.1,.93,1.05,.9,1.12,.88],scatter:.22,jitter:1.1,burst:.0016,lead:10},
    block:[[270,.0056,.45],[520,.0042,.75],[900,.0028,1],[1520,.0018,1],[2350,.0011,.9],[3500,.0007,.65],[5000,.0005,.32]],
    ticks:{count:16,level:.24},
    fan:{blades:7,level:.17},
    breath:[[84,.02,.8],[210,.009,.75],[580,.003,.55],[1500,.001,.3]],
    turbo:{hz:2050,level:.065}
  },
  // Toyota 1KD-FTV: a common-rail four, 1-3-4-2, with four valves, balance
  // shafts and a variable turbo. Three litres in four cylinders come out as a
  // hoarse, low growl with a hard knock from the iron block, louder than in the
  // later 1GD. The whistle comes early and stays thin.
  toyota1kd:{
    diesel:true,fire:[0,180,360,540],bands:[720,1000,1400,1950,2650,3600],
    exhaust:[[1,0],[.76,1.5],[1.17,.4],[.84,2.3]],
    pulse:{rise:.0011,fall:.0096,scatter:.12,rough:.34},
    pipe:[[37,.030,.9],[66,.023,1],[106,.016,1],[172,.011,1.2],[282,.007,1.25],[445,.0042,.95],[720,.0025,.45]],
    knock:{level:[1,.82,1.15,.9],scatter:.28,jitter:1.2,burst:.0020,lead:11},
    block:[[230,.0060,.6],[480,.0045,1],[830,.0030,1.05],[1350,.0018,1],[2100,.0012,.75],[3300,.0007,.42]],
    ticks:{count:16,level:.12},
    fan:{blades:10,level:.15},
    breath:[[88,.019,.8],[215,.009,.8],[580,.0028,.5],[1400,.001,.2]],
    turbo:{hz:2500,level:.025}
  },
  // Toyota 1HZ: a diesel six with swirl chambers and no turbo, 1-4-2-6-3-5. The
  // chambers stretch each burn, so it clatters softly over a full, even hum, and
  // the belt-driven camshaft stays quiet. By ear, with no recording to measure.
  toyota1hz:{
    diesel:true,fire:[0,120,240,360,480,600],bands:[650,920,1300,1850,2600,3600],
    exhaust:[[1,0],[.9,.5],[1.06,.2],[.88,1],[1.03,.3],[.94,.8]],
    pulse:{rise:.0012,fall:.0074,scatter:.07,rough:.24},
    pipe:[[42,.028,.6],[78,.021,1],[128,.014,1.05],[212,.009,1],[345,.0055,.85],[560,.0031,.5],[860,.002,.25]],
    knock:{level:[1,.88,1.08,.92,1.04,.9],scatter:.23,jitter:1.1,burst:.0019,lead:9},
    block:[[300,.0054,.5],[560,.004,.85],[940,.0026,1],[1480,.0016,.95],[2250,.0011,.75],[3400,.0007,.45]],
    ticks:{count:12,level:.15},
    fan:{blades:8,level:.17},
    breath:[[120,.016,.8],[290,.007,.75],[760,.0022,.5]]
  },
  // Toyota 2F: a long-stroke petrol six, 1-5-3-6-2-4. Front and rear trios
  // fire alternately into one cast manifold, for a slow, even throb with a
  // soft three-beat under it. Solid tappets and a fixed fan sit on top.
  toyota2f:{
    fire:[0,120,240,360,480,600],bands:[650,950,1350,1950,2750,3800],
    exhaust:[[1,0],[.8,1.7],[.97,.4],[.84,2],[1.04,.3],[.77,1.6]],
    pulse:{rise:.0021,fall:.0088,scatter:.045,rough:.11},
    pipe:[[46,.024,.5],[82,.018,1],[134,.013,1],[225,.008,.85],[390,.005,.6],[660,.0026,.32]],
    knock:{level:[1,.9,1.05,.95,1,.92],scatter:.12,jitter:.6,burst:.003,lead:0},
    block:[[310,.005,.7],[720,.0028,.8],[1480,.0015,.6],[2900,.0008,.4]],
    ticks:{count:12,level:.3},
    fan:{blades:12,level:.17},
    breath:[[88,.02,1],[182,.011,.85],[415,.005,.5],[900,.002,.25]]
  },
  // Subaru EA81: a carburetted flat four, 1-3-2-4. It fires evenly, but twice
  // on one bank and then twice on the other, through branches of different
  // length. The second pulse of each pair runs into the first and comes out
  // weaker, which is the offbeat boxer burble. Pushrods tick on both sides.
  ea81:{
    fire:[0,180,360,540],bands:[800,1130,1600,2250,3200,4600],
    exhaust:[[1.2,0],[.68,3],[.8,2.6],[.38,6]],
    pulse:{rise:.0014,fall:.0072,scatter:.06,rough:.15},
    pipe:[[58,.02,.6],[104,.015,1],[176,.011,1],[288,.007,.85],[455,.0045,.55],[760,.0024,.28]],
    knock:{level:[1,.86,1.04,.92],scatter:.13,jitter:.6,burst:.0024,lead:0},
    block:[[340,.0045,.5],[860,.0024,.75],[1750,.0013,.65],[3300,.0007,.45]],
    ticks:{count:8,level:.42},
    fan:{blades:8,level:.08},
    breath:[[112,.016,.8],[236,.009,1],[520,.004,.6],[1150,.0016,.3]]
  },
  // Volkswagen 1600 flat four, 1-4-3-2. Each pair of pulses comes from one bank,
  // as in the Subaru, but the short boxes end in one tail pipe right behind the
  // engine: a dry, hollow chatter. The cooling blower whirs over it, and there
  // is no water to hush the fins and the solid tappets.
  vw1600:{
    fire:[0,180,360,540],bands:[820,1180,1700,2400,3300,4600],
    exhaust:[[1.1,0],[.82,2],[.94,.8],[.62,3.6]],
    pulse:{rise:.0011,fall:.0056,scatter:.055,rough:.14},
    pipe:[[70,.016,.55],[128,.012,.95],[212,.009,1.05],[345,.006,.95],[560,.004,.7],[930,.0022,.4]],
    knock:{level:[1,.9,1.05,.88],scatter:.14,jitter:.6,burst:.0021,lead:0},
    block:[[420,.0046,.6],[1020,.0025,.85],[2100,.0014,.8],[3900,.0008,.6]],
    ticks:{count:8,level:.5},
    fan:{blades:28,level:.2},
    breath:[[130,.014,.65],[270,.008,.8],[600,.0035,.55],[1300,.0015,.3]]
  },
  // Chrysler 225 slant six, 1-5-3-6-2-4. The block leans over and leaves room
  // for long separate runners, short in the middle and long at the ends, into
  // one pipe. Mechanical tappets click over a hollow, even drone.
  slant6:{
    fire:[0,120,240,360,480,600],bands:[680,980,1420,2050,2900,4100],
    exhaust:[[1,2.2],[.88,1],[1.05,.1],[.94,2.4],[.86,1.1],[1.02,.2]],
    pulse:{rise:.0017,fall:.0078,scatter:.04,rough:.1},
    pipe:[[54,.022,.45],[93,.017,.9],[152,.012,1],[248,.008,.95],[410,.0052,.7],[690,.0027,.38]],
    knock:{level:[1,.93,1.04,.96,.99,.91],scatter:.1,jitter:.5,burst:.0026,lead:0},
    block:[[360,.0046,.55],[880,.0025,.75],[1950,.0013,.7],[3600,.0007,.5]],
    ticks:{count:12,level:.46},
    fan:{blades:7,level:.12},
    breath:[[96,.018,.9],[205,.01,1],[460,.0045,.55],[1000,.0018,.25]]
  },
  // Chrysler 318 LA V8, 1-8-4-3-6-5-7-2. Every quarter turn one cylinder
  // fires, but each bank takes them unevenly: twice in a row on the right,
  // later twice on the left. The left bank crosses under the car to join the
  // right, so its pulses arrive late. That is the burble. Hydraulic tappets
  // keep the top end quiet.
  la318:{
    fire:[0,90,180,270,360,450,540,630],bands:[660,960,1400,2050,2950,4250],
    exhaust:[[.92,3.4],[1.16,0],[.84,.7],[.96,3.1],[1.1,.3],[1,3.8],[.7,4.3],[1.04,.5]],
    pulse:{rise:.0019,fall:.0098,scatter:.05,rough:.12},
    pipe:[[42,.026,.55],[71,.02,.9],[116,.014,1],[187,.0095,1.05],[320,.006,.85],[540,.0032,.5]],
    knock:{level:[1,.95,.9,1.03,.97,1,.92,1.02],scatter:.1,jitter:.5,burst:.003,lead:0},
    block:[[260,.0055,.7],[620,.003,.6],[1350,.0016,.4],[2700,.0008,.22]],
    ticks:{count:16,level:.1},
    fan:{blades:7,level:.13},
    breath:[[76,.022,1],[158,.013,.95],[350,.006,.55],[820,.0022,.25]]
  },
  // Chevrolet small-block 350 in truck trim, 1-8-4-3-6-5-7-2. It has the same
  // uneven banks as the Chrysler, but breathes through log manifolds and a long
  // wide pipe that ends under the floor: deeper, rougher, with a big fan in the
  // cabin beside the driver.
  sbc350:{
    fire:[0,90,180,270,360,450,540,630],bands:[660,960,1400,2050,2950,4100],
    exhaust:[[.9,3.8],[1.2,0],[.82,.6],[.97,3.5],[1.13,.4],[1,4.2],[.66,4.7],[1.06,.5]],
    pulse:{rise:.002,fall:.0104,scatter:.055,rough:.14},
    pipe:[[37,.029,.7],[63,.022,1],[104,.015,1],[172,.01,.95],[295,.0062,.75],[500,.0034,.45]],
    knock:{level:[1,.94,.9,1.05,.96,1,.9,1.03],scatter:.12,jitter:.55,burst:.0032,lead:0},
    block:[[235,.006,.8],[570,.0033,.65],[1250,.0017,.45],[2550,.0009,.25]],
    ticks:{count:16,level:.13},
    fan:{blades:7,level:.2},
    breath:[[70,.023,1],[147,.013,.9],[330,.006,.55],[780,.0023,.27]]
  }
}

function random(seed){
  return ()=>{
    seed=seed+0x6d2b79f5|0
    let t=Math.imul(seed^seed>>>15,1|seed)
    t=t+Math.imul(t^t>>>7,61|t)^t
    return ((t^t>>>14)>>>0)/4294967296
  }
}

// The same set of modes in arithmetic, to measure how loud a loop comes out.
// The first lap settles the filters.
function ring(source,modes){
  const n=source.length,out=new Float32Array(n)
  for(const [hz,decay,level] of modes){
    const r=Math.exp(-1/(decay*synthRate)),a=2*r*Math.cos(tau*hz/synthRate),b=-r*r
    const scale=level*(1-r)
    let y1=0,y2=0,x1=0,x2=0
    for(let lap=0;lap<2;lap++)for(let i=0;i<n;i++){
      const x=source[i],y=a*y1+b*y2+x-x2
      y2=y1;y1=y;x2=x1;x1=x
      if(lap)out[i]+=y*scale
    }
  }
  return out
}

// Scale a dry loop for the loudness it has after its modes.
function level(a,modes,rms){
  const n=a.length
  const mean=a.reduce((sum,x)=>sum+x,0)/n
  for(let i=0;i<n;i++)a[i]-=mean
  const gain=rms/Math.sqrt(ring(a,modes).reduce((sum,x)=>sum+x*x,0)/n)
  for(let i=0;i<n;i++)a[i]*=gain
  return a
}

export function engineBand(spec,band){
  const nominal=spec.bands[band],cycle=120/nominal
  const cycles=Math.max(9,Math.round(1.7/cycle)),n=Math.round(cycles*cycle*synthRate)
  const rpm=cycles*120*synthRate/n,degree=n/cycles/720
  const next=random(9176+band*131+spec.fire.length*17),spread=()=>next()*2-1
  const noise=Float32Array.from({length:n},spread)
  const wrap=i=>(i%n+n)%n
  const pipe=new Float32Array(n),block=new Float32Array(n),breath=new Float32Array(n)
  const {pulse,knock,ticks,fan}=spec
  // Add a one-sided event starting between samples, so that firing intervals
  // are not rounded to the sample grid.
  const event=(dest,at,length,shape)=>{
    const first=Math.ceil(at)
    for(let i=first;i<at+length*synthRate;i++)dest[wrap(i)]+=shape((i-at)/synthRate,noise[wrap(i)])
  }
  // At speed the valve is open for less time.
  const fall=Math.min(pulse.fall,cycle*.075),stroke=cycle/spec.fire.length
  for(let k=0;k<cycles;k++){
    spec.fire.forEach((angle,c)=>{
      const top=(k*720+angle)*degree
      const [strength,delay]=spec.exhaust[c],push=strength*(1+pulse.scatter*spread())
      event(pipe,top+delay*.001*synthRate,fall*7,(t,x)=>push*(1-Math.exp(-t/pulse.rise))*Math.exp(-t/fall)*(1+pulse.rough*x*3))
      const blow=knock.level[c]*(1+knock.scatter*spread()),at=top+knock.jitter*spread()*degree
      event(block,at,knock.burst*7,(t,x)=>blow*Math.exp(-t/knock.burst)*(.45+.9*x))
      // The injector opens a few degrees ahead of the main knock.
      if(knock.lead)event(block,at-knock.lead*degree,.003,(t,x)=>.26*blow*Math.exp(-t/.0005)*(.6+x))
      const draw=.85+.15*strength
      event(breath,top+200*degree,stroke*1.5,(t,x)=>draw*Math.sin(Math.min(1,t/(stroke*1.5))*Math.PI)**2*(1+.9*x))
    })
    for(let i=0;i<ticks.count;i++){
      const tap=ticks.level*(1+.35*Math.sin(i*2.4)+.2*spread())
      event(block,(k*720+(i+.37)*720/ticks.count)*degree,.004,(t,x)=>tap*Math.exp(-t/.0006)*(.7+.8*x))
    }
  }
  const blades=fan.blades*cycles*tau/n
  // Blade passing plus the rush of air it chops.
  let slow=0
  for(let lap=0;lap<2;lap++)for(let i=0;i<n;i++){
    slow+=.16*(noise[i]-slow)
    if(lap)block[i]+=fan.level*(.16*Math.sin(i*blades)+slow*(1+.5*Math.sin(i*blades)))
  }
  return {rpm,pipe:level(pipe,spec.pipe,.23),block:level(block,spec.block,spec.diesel?.17:.15),breath:level(breath,spec.breath,.2)}
}

// The whistle of a compressor: a thin tone that shimmers, over a hiss. It turns
// at its own speed, so it is one loop apart from the bands of the engine.
export function turboClip({hz}){
  const n=synthRate,next=random(8303),a=new Float32Array(n)
  let near=0,far=0
  for(let lap=0;lap<2;lap++)for(let i=0;i<n;i++){
    const x=next()*2-1,t=tau*i/n
    near+=.55*(x-near);far+=.2*(near-far)
    a[i]=(.5+.1*Math.sin(5*t))*Math.sin(hz*t+.5*Math.sin(3*t))+.16*Math.sin((hz+37)*t)+.12*Math.sin(2*hz*t)+.3*(near-far)
  }
  return a
}

// The gears of the gearbox, heard when the fuel is cut at speed: a tone tied to
// the input shaft, beaten by the pulses of the cylinders. One second at 2,400 rpm.
export const whineRpm=2400
export function whineClip({order,side}){
  const n=synthRate,turn=whineRpm/60,a=new Float32Array(n)
  for(let i=0;i<n;i++){
    const t=tau*turn*i/n,sway=.35*Math.sin(tau*3*i/n)
    a[i]=.42*Math.sin(order*t+sway)+.34*Math.sin((order-side)*t+sway+1)+.24*Math.sin((order+side)*t+sway+2)+.12*Math.sin((order-2*side)*t+3)
  }
  return a
}

const ready=new Map()
// One band per call keeps a phone from dropping a run of frames on the first
// use of an engine. An offline render asks for all of them at once.
export function engineBands(id,all=false){
  const spec=engines[id]
  if(!ready.has(id))ready.set(id,[])
  const bands=ready.get(id)
  do{
    if(bands.length<spec.bands.length)bands.push(engineBand(spec,bands.length))
  }while(all&&bands.length<spec.bands.length)
  return bands.length===spec.bands.length?bands:null
}

// Equal-power crossfade between the two bands around the current speed.
export function bandWeights(bands,rpm){
  const weights=bands.map(()=>0)
  let i=0
  while(i<bands.length-2&&rpm>bands[i+1].rpm)i++
  const a=bands[i].rpm,b=bands[i+1].rpm
  const x=Math.max(0,Math.min(1,Math.log(Math.max(rpm,1)/a)/Math.log(b/a)))
  weights[i]=Math.cos(x*Math.PI/2);weights[i+1]=Math.sin(x*Math.PI/2)
  return weights
}

export class SynthEngine{
  constructor(sound,id){this.sound=sound;this.id=id;this.spec=engines[id];this.voices=null}

  // Parallel resonances, each with unity gain at its centre.
  resonator(modes,dest){
    const {sound}=this,{ctx}=sound
    if(!ctx.createBiquadFilter)return dest
    const input=ctx.createGain()
    for(const [hz,decay,level] of modes){
      const band=sound.filter('bandpass',hz,Math.PI*hz*decay),gain=ctx.createGain()
      gain.gain.value=level
      input.connect(band).connect(gain).connect(dest)
    }
    return input
  }

  start(){
    const {sound}=this,{ctx}=sound
    const bands=engineBands(this.id,sound.renderTime!==undefined)
    if(!bands)return
    const at=(sound.renderTime??ctx.currentTime)+.019
    const out={pipe:sound.pipe,block:sound.engineBus,breath:sound.inlet}
    for(const stem of stems)out[stem]=this.resonator(this.spec[stem],out[stem])
    this.bands=bands
    this.voices=bands.flatMap((band,index)=>stems.map(stem=>{
      const clip=ctx.createBuffer(1,band[stem].length,synthRate)
      clip.getChannelData(0).set(band[stem])
      const voice=sound.loop(clip,out[stem],at)
      voice.rate.value=875/band.rpm
      return {...voice,rpm:band.rpm,index,stem}
    }))
    if(this.spec.turbo){
      const clip=ctx.createBuffer(1,synthRate,synthRate)
      clip.getChannelData(0).set(turboClip(this.spec.turbo))
      this.whistle=sound.loop(clip,sound.engineBus,at)
    }
    if(this.spec.whine){
      const clip=ctx.createBuffer(1,synthRate,synthRate)
      clip.getChannelData(0).set(whineClip(this.spec.whine))
      this.whine=sound.loop(clip,sound.engineBus,at)
    }
    if(this.spec.motor){
      const clip=ctx.createBuffer(1,synthRate,synthRate)
      clip.getChannelData(0).set(whineClip(this.spec.motor))
      this.motor=sound.loop(clip,sound.engineBus,at)
    }
  }

  quiet(set){
    for(const voice of this.voices||[])set(voice.gain,0,.02)
    if(this.whistle)set(this.whistle.gain,0,.02)
    if(this.whine)set(this.whine.gain,0,.02)
    if(this.motor)set(this.motor.gain,0,.02)
  }

  drive(set,rpm,gas,load,cam,shift,field,startFade,exhaust=0,electric=null){
    if(!this.voices)this.start()
    if(!this.voices)return
    const {spec,bands}=this,interior=cam===0,hood=cam===1
    const weights=bandWeights(bands,rpm)
    const low=bands[0].rpm,span=Math.max(0,Math.min(1,(rpm-low)/(bands.at(-1).rpm-low)))
    const off=Math.max(0,Math.min(1,(rpm-low*1.35)/(low*.9)))*(1-Math.max(gas,load))
    const levels=spec.diesel?{
      // The knock carries the idle. Under load the exhaust growls over it, and
      // with the pump shut on the overrun there is nothing left to knock.
      pipe:(.36+.6*load+.18*span)*(1-.36*off),
      block:(.6+.12*load-.16*span)*(1-.66*off),
      breath:.1+.2*load+.12*span
    }:{
      pipe:(.38+.38*load+.12*span)*(1-.4*off),
      block:.24+.1*load+.18*span,
      breath:.07+.5*load*(.5+.5*span)
    }
    const place={
      pipe:(hood?.58:interior?.79:1.04-.35*field.front)*field.pipe*(1+.72*exhaust),
      block:hood?1.15:interior?.62:.6+.32*field.front,
      breath:(hood?1.2:interior?.8:.5+.35*field.front)*field.inlet
    }
    // Where the whine was measured, little of the engine is left under it.
    const volume=startFade*(1-(spec.whine?.55:.26)*shift)
    if(this.whistle){
      // The turbine takes its time to spin up, and longer to run down.
      const spool=(.12+.88*Math.max(load,gas*.5))*(.3+.7*span)
      set(this.whistle.rate,field.source*(.72+1.75*spool),.42)
      set(this.whistle.gain,spec.turbo.level*spool*place.breath*volume,.34)
    }
    if(this.whine){
      const lift=Math.max(1-gas,shift)*Math.max(0,Math.min(1,(rpm-950)/900))
      // With the clutch open the input shaft is on its own, and the box brakes it
      // a little sooner than the flywheel slows.
      set(this.whine.rate,field.source*rpm*(1-.07*shift)/whineRpm,.018)
      set(this.whine.gain,spec.whine.level*lift*place.block*startFade,.035)
    }
    if(this.motor){
      // The electric motor pulls hardest from rest, and brakes the bus as a
      // generator when the driver lifts.
      // It turns on its own while the diesel is off.
      const turn=electric?electric.rpm:rpm,turns=Math.max(0,Math.min(1,electric?turn/260:(rpm-low)/500))
      set(this.motor.rate,field.source*turn/whineRpm,.018)
      set(this.motor.gain,spec.motor.level*turns*Math.max(load*(1-.5*span),.6*(1-gas))*(1-.7*shift)*place.block*(electric?.fade??startFade),.05)
    }
    for(const voice of this.voices){
      set(voice.rate,field.source*rpm/voice.rpm,.018)
      set(voice.gain,weights[voice.index]*levels[voice.stem]*place[voice.stem]*volume,.028)
    }
  }
}
