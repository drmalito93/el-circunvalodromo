// VITE_STAGE=circunvalar builds El Circunvalódromo: only the Bogotá stages,
// its own cars and a Spanish and English interface.
export const own=(import.meta.env?.VITE_STAGE??globalThis.process?.env?.VITE_STAGE)==='circunvalar'
// VITE_RENAULT4=no leaves out the car, its files, photographs and credit.
export const renault4=own&&(import.meta.env?.VITE_RENAULT4??globalThis.process?.env?.VITE_RENAULT4)!=='no'
