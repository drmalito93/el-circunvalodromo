import {DatabaseSync} from 'node:sqlite'

// The parts of D1 that the worker uses, over SQLite in memory.
export function database(){
  const db=new DatabaseSync(':memory:')
  const prepare=(sql,args=[])=>({
    bind:(...values)=>prepare(sql,values),
    first:async()=>db.prepare(sql).get(...args)??null,
    all:async()=>({results:db.prepare(sql).all(...args)}),
    run:async()=>db.prepare(sql).run(...args)
  })
  return {prepare,batch:async list=>{for(const one of list)await one.run()},db}
}
