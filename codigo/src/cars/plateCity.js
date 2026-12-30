// The city under a Bogotá plate tells when it was issued: Distrito Especial
// until the constitution of 1991, Santafé de Bogotá until 2000 and Distrito
// Capital since. A plate copied from a photograph keeps what the photograph
// shows, as owners get a new one with the name of the day.
export const plateCity=era=>{
  const year=parseInt(era,10)
  return year<=1991?'BOGOTA D.E.':year<=2000?'STFE DE BOGOTA':'BOGOTA D.C.'
}
