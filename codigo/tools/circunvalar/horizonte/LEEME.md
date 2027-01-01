# La ciudad de fondo

Con esto se hizo `public/circunvalar/horizonte/`: Bogotá más allá del mapa, hasta los cerros del occidente. La dibuja
`src/circunvalar/horizonte.js` en la avenida, en las vías de los cerros que pasan a menos de 9 km de ella y en La Séptima.

Desde una carpeta de trabajo vacía, fuera del repositorio:

```sh
pip install numpy scipy pillow shapely rasterio requests
H=/ruta/al/repo/codigo/tools/circunvalar/horizonte
python3 $H/edificios.py; python3 $H/manzanas.py; python3 $H/calles.py   # Catastro
python3 $H/relieve.py; python3 $H/satelite.py                           # Copernicus
VITE_STAGE=circunvalar node $H/ejes.mjs > ejes.json
python3 $H/arma.py                                                      # todo, o solo: suelo torres luces foto
```

- `*-suelo.bin`: relieve, con triángulos más grandes mientras más lejos. No repite lo que el mapa ya tiene (`tapa` en `TIERRAS`).
- `*-torres.bin`: una caja por edificio, con sitio, planta y pisos reales, y las manzanas de casas cerca del borde del mapa. Mientras
  más lejos, solo los más altos. Van ordenadas de lejos a cerca, porque a esa distancia la profundidad no alcanza para separarlas.
- `*-luces.bin`: alumbrado sobre la malla vial. Solo se baja en las etapas con luces de calle.
- `sabana.webp`: foto de Sentinel-2, con el occidente a la derecha.

Real: sitio, tamaño aproximado y pisos de cada edificio, manzanas, relieve y calles. Inventado: color y ventanas de las fachadas,
altura y techos de las casas, y el punto exacto de cada lámpara.

En La Séptima las torres empiezan a 432 m de la vía, donde terminan los edificios de `septima_obra.py`, y se deja libre el barrio
La Mariposa. Si se agrega allá un edificio a más distancia, hay que sacarlo de aquí para que no salga doble.

## La franja del norte

La ciudad cercana (`fondo` y `lejos`) se acaba en z 6640 entre x 2068 y 5290, y `tapa` la da por hecha hasta 7565. Por ese hueco se veía
el cielo como un parche blanco, bajando de Patios. `arma.py franja` agrega ahí suelo, edificios, casas y luces al final de los tres archivos
`bogota-*.bin` y anota cuántos son en `franja`, en el encabezado. Se puede correr sola y repetir; si se rehacen `suelo`, `torres` o `luces`,
hay que correrla después.
