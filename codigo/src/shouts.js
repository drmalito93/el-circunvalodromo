// What people shout in NO VECI, in Juan's own words. Like the slogans, they
// stay in Spanish in both languages.
export const shouts={
  praise:['Uy juemadre!','Ishh!!!','ÁGASE EL AVISPAO','Ojo ahí','Mera cabrilla'],
  knock:['Pilas manito','Paila','Sale con polichada'],
  wreck:['Uy se volvió miércoles']
}
// Every phrase of a kind comes up before one is heard again.
export class Shouter{
  constructor(random=Math.random){this.random=random;this.left={};this.last=null}
  say(kind){
    let left=this.left[kind]
    if(!left?.length)left=this.left[kind]=[...shouts[kind]]
    const fresh=left.length>1?left.filter(text=>text!==this.last):left
    const text=fresh[Math.min(fresh.length-1,Math.floor(this.random()*fresh.length))]
    left.splice(left.indexOf(text),1)
    return this.last=text
  }
}
