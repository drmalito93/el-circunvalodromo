// Original Romanian competition and support-car designs. The numbers are
// stable even on the two road cars, whose registrations carry the year.
export const breakEntries=(stock,rally)=>[
  {id:'pitesti',name:'Uzina Pitești',number:'73',colour:'#f4ebd6',accent:'#114982',registration:'1-AG-1373'},
  {id:'salvamont',name:'Salvamont',number:'04',colour:'#c31717',accent:'#fff7dd',rack:true,registration:'2-BV-0404'},
  {id:'carpati',name:'Carpați',number:'31',colour:'#103f35',accent:'#e9b64b',rack:true,registration:'1-SB-3113'},
  {id:'fulger',name:'Fulger',number:'9',colour:'#f4ac0f',accent:'#161821',registration:'1-CJ-0909'},
  {id:'delta',name:'Delta Dunării',number:'24',colour:'#287db1',accent:'#ff6620',registration:'1-TL-2412'},
  {id:'posta',name:'Poșta',number:'62',colour:'#f7c137',accent:'#164587',roadTrim:true,registration:'3-B-6213'},
  {id:'mandarin',name:'Portocaliu 1976',year:1976,number:'76',colour:'#df5216',accent:'#f2e7d0',roadTrim:true,registration:'1-AG-1976'},
  {id:'visiniu',name:'Vișiniu',year:1978,number:'78',colour:'#690e24',accent:'#c9ae80',roadTrim:true,registration:'1-BV-1978'}
].map(e=>({...e,estate:true,headlights:e.roadTrim?stock:rally}))
