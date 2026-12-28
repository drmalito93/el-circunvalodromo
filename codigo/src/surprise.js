// Juan's joke. The garage shows the Captiva Sport like any other car, but
// whoever takes it to an event finds it on the bed of a tow truck, and drives
// the truck. Its times belong to the truck. Finishing the full rally wins the
// Captiva: from then on it runs on its own wheels and the truck joins the
// garage. This has a mark of its own, apart from the fast cars.
export class Surprise{
  constructor({get,store,cars}){
    Object.assign(this,{get,store})
    this.prize=cars.find(car=>car.id==='chevrolet-captiva-sport')
    this.truck=cars.find(car=>car.id==='chevrolet-npr-camabaja')
    this.loaded=new Map()
  }
  get won(){return !this.prize||!this.truck||!!this.get('unlocked').captiva}
  // True only for the rally that wins it.
  win(){
    if(this.won)return false
    this.store('unlocked',{...this.get('unlocked'),captiva:true})
    return true
  }
  shown(cars){return this.won?cars:cars.filter(car=>car.id!==this.truck.id)}
  // The car that turns up at the start. The load keeps the chosen paint.
  raced(car){
    if(this.won||car?.id!==this.prize.id)return car
    const {truck,loaded}=this,{id,colour,metallic,registration}=car.livery
    if(!loaded.has(id)){
      const livery={...truck.livery,cargo:{...truck.livery.cargo,colour,metallic,registration}}
      loaded.set(id,{...truck,livery,exterior:()=>truck.exterior(livery),cockpit:()=>truck.cockpit(livery)})
    }
    return loaded.get(id)
  }
}
