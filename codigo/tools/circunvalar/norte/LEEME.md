# Autopista – Sesquilé – Guatavita – Guasca – Alto de la Cuchilla

Con estos scripts se hizo la zona "La Cuchilla" del juego: `public/circunvalar/norte/` y `src/circunvalar/norte.js`.
Todo sale de datos abiertos. Nada se midió en la vía.

Se corren desde una carpeta de trabajo vacía, fuera del repositorio, en este orden:

```sh
pip install numpy scipy pillow pyproj rasterio shapely pandas pyarrow requests
N=/ruta/al/repo/codigo/tools/circunvalar/norte; mkdir d
python3 $N/osm.py; python3 $N/osm_norte.py   # calles de OpenStreetMap
python3 $N/eje.py                             # una sola vía continua: eje0.json
python3 $N/datos.py wc                        # suelos de WorldCover y caja.json
python3 $N/dem.py                             # alturas de Copernicus (pide W074.tif y N05W074.tif, GLO-30)
python3 $N/chm.py; python3 $N/s2.py; python3 $N/ov.py   # árboles, color del suelo, casas
python3 $N/mlyf.py                            # señales y postes vistos en Mapillary
mkdir o; python3 $N/eje_perfil.py             # eje y alturas cada metro
python3 $N/paisaje.py                         # escribe los archivos del juego, unos 2 minutos
```

`eje.py` usa `ruta.py`, que busca el camino entre los puntos de paso. `hoja.py` arma una hoja de fotos de la vía para comparar.

Coordenadas: `x = 4906500 - E`, `z = N - 2104500` (EPSG:9377). Es un origen propio, distinto al de Bogotá, para que las
posiciones no pierdan precisión. Una etapa dice que está aquí con `land:'norte'` en `hillStages.js`.

Qué es aproximado: las alturas (satélite, 30 m), las fachadas y los pisos de las casas, las cercas, los muros, qué se siembra
en cada lote y los postes de luz entre los que se ven en las fotos. Las curvas más cerradas de Sesquilé se abrieron un poco.

Al cambiar la vía hay que correr `node tools/circunvalar/limits.mjs` para el ranking.

## Las otras dos vías

`region.py` dice qué cambia de una a otra. Se escoge con una variable, y cada región usa su propia carpeta de trabajo:

- `REGION=calera`: Patios – La Calera – Guasca – Alto de la Cuchilla (`LCG`, 48,4 km). Los mismos pasos de arriba.
- `REGION=septima`: Carrera Séptima, de la Calle 92 a La Caro. Tiene dos calzadas y sale de los planos de IDECA:

```sh
export REGION=septima; mkdir d o
python3 $N/septima_datos.py                   # ejes de OSM y capas de IDECA: calzada, andén, separador, edificios, árboles
python3 $N/datos.py wc; python3 $N/dem.py; python3 $N/chm.py; python3 $N/s2.py; python3 $N/ov.py; python3 $N/mlyf.py
python3 $N/septima_mdt.py; python3 $N/septima_orto.py   # terreno a 2 m y ortofoto a 1 m, de 2025
python3 $N/septima_eje.py                     # centro y ancho de cada calzada, medidos en los planos
python3 $N/septima_obra.py                    # escribe los archivos del juego, unos 2 minutos
```

`SEN` va hacia el norte; `SES` y `SET`, hacia el sur. Entre la Calle 187 y cerca de La Caro (SEN 10406 a 17499) es una sola vía
de doble sentido. Los edificios tienen su planta y sus pisos reales; las fachadas se escogen por altura. Al norte del Distrito
no hay planos: ahí la franja, las casas y las alturas salen de satélite y de OpenStreetMap.
