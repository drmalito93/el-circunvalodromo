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

## Las otras vías

`region.py` dice qué cambia de una a otra. Se escoge con una variable, y cada región usa su propia carpeta de trabajo:

- `REGION=calera`: Patios – La Calera – Guasca – Alto de la Cuchilla (`LCG`, 48,4 km). Los mismos pasos de arriba.
- `REGION=yerbabuena`: Autopista Norte – Castillo Marroquín – Altos de Yerbabuena – El Salitre (`YER`, 18,2 km). Los mismos pasos de la primera, con
  las calles de OpenStreetMap entre 4,75 y 4,95 N y 74,10 y 73,90 O. `castillo.py` modela el Castillo Marroquín y las barreras del paso elevado, y
  `paisaje.py` lo llama. De la subida no hay fotos de la calle: el pavimento sale de OpenStreetMap y lo demás es supuesto. En el castillo son
  supuestos el costado sur, la parte de atrás y las medidas de los vanos.
- `REGION=septima`: Carrera Séptima, de la Calle 92 a La Caro. Tiene dos calzadas y sale de los planos de IDECA:

```sh
export REGION=septima; mkdir d o
python3 $N/septima_datos.py                   # ejes de OSM y capas de IDECA: calzada, andén, separador, edificios, árboles
python3 $N/datos.py wc; python3 $N/dem.py; python3 $N/chm.py; python3 $N/s2.py; python3 $N/ov.py; python3 $N/mlyf.py
python3 $N/septima_mdt.py; python3 $N/septima_orto.py   # terreno a 2 m y ortofoto a 1 m, de 2025
python3 $N/septima_eje.py                     # centro y ancho de cada calzada, medidos en los planos
python3 $N/septima_obra.py                    # escribe los archivos del juego, unos 2 minutos
python3 $N/septima_hitos.py                   # edificios reconocibles, una sola vez sobre lo anterior
VITE_STAGE=circunvalar node tools/circunvalar/vias.mjs vias.json septima   # desde codigo/, como los que siguen
python3 $N/septima_orillas.py vias.json       # borde limpio entre andén y pasto
python3 $N/septima_calle.py                   # fachadas corrientes, muros, setos y rejas de las fotos
python3 $N/septima_pasos.py vias.json          # puentes peatonales y paso de la Calle 100, según fotos
python3 $N/septima_muros.py vias.json          # muros de piedra, grafitis, terracota y bloque de las fotos
python3 $N/../pasarelas.py vias.json septima    # los nueve puentes peatonales, con escaleras y rampas
python3 $N/septima_116_134.py                  # los edificios entre las calles 116 y 134 y los dos moteles
python3 $N/septima_chico.py                    # cerca de piedra y portones del parque del Museo del Chicó
python3 $N/septima_rural.py vias.json         # de la 170 a La Caro: muros, monte, tierra y roca según 50 fotos
python3 $N/../dorso.py vias.json septima arregla   # el otro lado de lo que se vería transparente
```

`septima_pasos.py` corre una sola vez, después de `septima_calle.py` y antes de `dorso.py`. Su tabla `PEATONALES` dice cuáles
puentes son de concreto con barandas amarillas y cuáles de cercha; `CIEN` ubica las columnas pintadas de la Calle 100.
Los puentes que deja los rehace después `pasarelas.py`.

`septima_muros.py` pone los muros que el mapa no tenía. Las tablas van en metros de cada vía: `QUITA` lo que sobraba, `PAREDES`
los muros, `BARRANCOS` los taludes sembrados al pie, `NEGROS` y `TRAZOS` el muro negro de la calzada sur (SET 1180 a 1438). Los dibujos son
inventados, no copian los de las fotos. También pone en cero el alto de los árboles que quedaban atravesados: con alto cero o
negativo el juego no los siembra (`trackTrees` en `scene.js`) y los demás guardan su forma; bajarlos de altura no sirve, porque siempre se plantan sobre el suelo.

`pasarelas.py vias.json septima|calera|cerros|avenida` rehace los 14 puentes peatonales del juego: nueve en la Séptima, uno en La
Calera, uno en la vía a Patios y tres en la Circunvalar. Once tienen fotos recientes; los del norte (SEN 19630, 20672 y 21924) siguen la
planta de OpenStreetMap y el modelo de sus vecinos. La tabla `PUENTES` dice vía, metro, estilo, gálibo, puntas del tablero y accesos de cada lado
(`escalera`, `rampa`, `torre` de ascensor o `paso` a nivel hasta la ladera). `VIEJAS` es la planta del puente que había y `RAMPAS`, dónde
sobran casas. Corre una sola vez sobre el mapa sin él y después va `dorso.py` de esa zona. Los choques nuevos van al final de la tabla y
los viejos se encogen en su sitio, porque `cerros/cortes.bin` los nombra por número.
`septima_116_134.py` cambia las cajas genéricas de los dos costados entre las calles 116 y 134 por 95 lotes hechos uno por uno, y pone
los moteles La Cita y Rocamar junto al Hospital Simón Bolívar. Corre una sola vez, después de `pasarelas.py` y antes de `dorso.py`. Las plantas
salen de Catastro (`datos/septima_116_134.json`, con el número de cada lote); pisos, colores y letreros, de fotos de 2025, solo como referencia.
Cada lote es una función corta: `Barrio.lote` levanta los costados y `Frente` pinta la fachada en fracciones del frente y metros de alto.
Los dibujos y la tabla `LETREROS` están en `septima_116_134_tex.py` (`python3 septima_116_134.py dibujos` rehace solo las texturas).
Con sus 27 capas, `h1.webp` y `luces2.webp` quedan llenas: lo que siga necesita hojas nuevas. Los lotes en obra o demolidos llevan
cerramiento. No toca las estaciones de gasolina ni los edificios que ya hizo `septima_hitos.py`.

`septima_chico.py` levanta los 240 m de cerca del parque del Museo del Chicó: rejas con columnas pareadas, garita, torres almenadas, muros
calados y los dos portones, más la casa de teja de atrás. Corre una sola vez, después de `septima_116_134.py`. Los puntos
(`datos/septima_chico.json`) salen de cruzar rumbos en varias fotos. La piedra y la placa van en sitios libres de `u_avisos2` y `u_avisos0`,
así que no gasta capas ni toca `pista.js`.

Los árboles del censo de La Séptima crecen y abren la copa en `src/world/woodland.js` (`broad`), no en `arboles.bin`.

`SEN` va hacia el norte; `SES` y `SET`, hacia el sur. Entre la Calle 187 y cerca de La Caro (SEN 10406 a 17499) es una sola vía
de doble sentido. Los edificios tienen su planta y sus pisos reales; las fachadas se escogen por altura. Al norte del Distrito
no hay planos: ahí la franja, las casas y las alturas salen de satélite y de OpenStreetMap.

`septima_hitos.py` hace uno por uno los edificios reconocibles: Santa Fe, Hampton, Hacienda Santa Bárbara, Lumina, la W y sus
vecinos, Teatro Patria, la torre sin terminar de la calle 100, el muro del Cantón Norte, Usaquén Plaza, el hotel bh con el Zeekr
House, la torre BYD, Colsubsidio, Autogermana, Palatino, Quick Oil, North Point, el Simón Bolívar y las casas de La Mariposa. Quita
sus cajas genéricas y pone las nuevas. Los dibujos (`septima_hitos_tex.py`) van en `h1.webp` (hoja `h`, desde la capa 64) y
`luces2.webp` (hoja `l`, desde la 128); las plantas, en `datos/septima_hitos.json`. Para repetirlo, partir de los archivos de
`septima/` que dejó `septima_obra.py` (los del commit b8aa325); `dibujos` cambia solo las texturas. Es aproximado: alturas de piso,
ventanas prendidas, costados sin foto y el reparto de colores de La Mariposa, que sigue la altura de la ladera.

`../torres.py` hace otros edificios reconocibles que se ven desde la Séptima (de la Calle 98 a la 113 y de la 134 al norte) y desde la
Circunvalar (centro, Bavaria, Rosales, la Calle 100). Corre una sola vez, después de todos los demás y antes de `dorso.py` (Séptima y
Circunvalar) y de `titulo.mjs`. Quita las cajas genéricas y pone las nuevas; en la Circunvalar los triángulos quitados quedan aplastados en su
sitio, porque `cerros/cortes.bin` los cita por número. Los dibujos (`../torres_tex.py`) van en `pista/h2.webp` (hoja `h`, desde la capa 128) y
`pista/luces3.webp` (hoja `l`, desde la 192); las plantas de Catastro, en `../datos/torres.json`. Para repetirlo, partir de los archivos
de `septima/` y `pista/` de antes. Color, balcones y remates salen de fotos; las luces prendidas y los costados sin foto son aproximados.

`septima_orillas.py`, `septima_calle.py` y `dorso.py` son la primera ronda de realismo de la Séptima, comparada con 1.365 vistas de Mapillary en
41 puntos y a lo largo de toda la vía. Van una sola vez y en ese orden: si `septima_hitos.py` se repite, hay que repetirlos después. Las fachadas
corrientes ya no se escogen por altura: `datos/septima_calle.json` dice cuál lleva cada edificio (262 clasificados a ojo, 659 por el color medido y
el resto con las proporciones de sus vecinos) y qué hay de verdad donde había un muro o un seto inventado.

## Autopista Norte de La Caro a Tocancipá y Sesquilé

Región `tocancipa`, con dos calzadas de un solo sentido: `TCN` (35.550 m, al norte) y `TCS` (35.847 m, al sur, desde Sesquilé). De Tocancipá a
Sesquilé (TCN desde 19019, TCS hasta 16624) la línea, las señales, los postes y las barreras son las que publicó Anabelle en
[curva-ciega-piezas](https://github.com/anabelle/curva-ciega-piezas), `roads/tunja`. Desde una carpeta de trabajo con OSM (`d/*.json`), alturas,
copas, Sentinel-2 y Mapillary:

```
T=.../curva-ciega-piezas/roads/tunja
python3 .../norte/autopista_ruta.py $T                     # las dos calzadas: OpenStreetMap y, en su tramo, la línea de Anabelle
python3 .../norte/datos.py wc; dem.py; ov.py; chm.py; mlyf.py; s2.py   # con REGION=tocancipa, como las otras regiones
REGION=tocancipa python3 .../norte/autopista_eje.py        # eje, ancho, altura; abre las calzadas donde se pisarían
REGION=tocancipa python3 .../norte/autopista_tunja.py $T   # cambia los objetos de Mapillary de ese tramo por los suyos y deja barreras.json
REGION=tocancipa python3 .../norte/autopista.py            # 4 minutos
# desde codigo/, una vez cada uno y en este orden:
VITE_STAGE=circunvalar node tools/circunvalar/vias.mjs vias.json tocancipa
python3 tools/circunvalar/pasarelas.py vias.json tocancipa # doce puentes peatonales
python3 tools/circunvalar/estaciones.py tocancipa          # nueve estaciones
python3 tools/circunvalar/norte/autopista_rural.py vias.json   # bosques, taludes, setos y separador según 320 fotos
python3 tools/circunvalar/dorso.py vias.json arregla tocancipa
VITE_STAGE=circunvalar node tools/circunvalar/luminarias.mjs
```

`estaciones.py` vuelve a comprimir `pista/luces1.webp`: partir siempre de la versión de `main`. Si se corre `filo.py`, repetir
`rotulos_autopista.py` (señales de 80, 70 y vía lateral).

- De datos: trazado, carriles, pasos elevados, puentes peatonales y planta del peaje (OSM), casas y bodegas (Overture), postes, luminarias, señales,
  barreras y vallas (Mapillary), copas y terreno (satélite).
- De fotos: color de las rayas, bermas, estilo de los puentes, cortes y taludes (`TALUDES`), arboledas (`SIEMBRAS`), marca de las estaciones y el
  peaje El Roble (`plaza`). `S0` pasa las tablas viejas de la calzada al sur a los metros de ahora.
- Supuesto: textos de vallas y avisos verdes, árboles del separador, formas del Taj Mahal del Parque Jaime Duque, alturas de las piezas,
  tiendas de las estaciones. No hay retornos ni carriles de desaceleración. En el peaje el paso del medio de cada calzada queda sin caseta.
- La vía `NOR` de La Cuchilla empieza en este mismo tramo de Autopista, poco antes de Sesquilé, pero es otra región: se pasa de una a otra
  cambiando de etapa.

## Realismo de La Calera y La Cuchilla

Primera ronda, comparada con fotos de Mapillary en 69 puntos de `LCG` (Patios a La Calera y la llegada a Guasca) y 15 de `NOR`. Entre los metros
11000 y 29000 de `LCG`, y en el páramo, no hay fotos de 360 recientes. Desde `codigo/`, una sola vez sobre lo que dejan los pasos de arriba:

```sh
python3 tools/circunvalar/norte/taludes_tex.py     # tela verde, concreto lanzado, anden y cantera, en espacios libres de cerros/b2.webp y a3.webp
VITE_STAGE=circunvalar node tools/circunvalar/vias.mjs vias.json calera
python3 tools/circunvalar/norte/calera_calle.py vias.json     # taludes, gaviones, setos y puente peatonal; quita muros inventados
python3 tools/circunvalar/norte/calera_pueblo.py vias.json    # entrada al pueblo: anden, centro comercial, locales, cantera y postes
python3 tools/circunvalar/pasarelas.py vias.json calera
python3 tools/circunvalar/norte/calera_lugares.py vias.json   # Carulla, D1, El Tambor, Calera Hills y Calera Gardens; necesita letreros.py
python3 tools/circunvalar/dorso.py vias.json calera arregla
```

`calera_lugares.py` cambia los edificios genéricos de esos cinco lugares por los de las fotos y sube los lotes de Carulla y D1, que el terreno de
satélite dejaba por debajo de la calzada. Las plantas son de OpenStreetMap; los avisos de otros negocios van sin nombre.

`grazed` en `hillStages.js` marca estas etapas: pasto corto de potrero, menos maleza en la orilla y verde más seco. `hedged` en `fields.js` dice en
qué metros hay matorral contra la vía. Si se repite `filo.py`, hay que repetir `taludes_tex.py`, porque rehace las dos hojas. Parta siempre de las
hojas de `main` y corralo una vez: cada pasada comprime de nuevo.

Las orillas de la vía a Choachí usan las mismas funciones (`choachi_orillas.py vias.json`, zona `cerros`, antes de `dorso.py vias.json arregla cerros`): ver REALISMO.md.

La vía de El Verjón va después de las dos de Choachí y antes de `dorso.py`: `verjon_orillas.py vias.json`, `verjon_orillas.py vias.json entrada` y `verjon_casas.py vias.json` (una sola vez cada uno). Si se cambian cercas o barandas en `cerros`, al final se repite `cercas.mjs`.

Lo que faltaba en la vía a Choachí: `choachi_casas2.py vias.json`, una sola vez, después de `choachi_casas.py` y de las de El Verjón; luego `dorso.py` y `cercas.mjs`.

Las vías del Parque Nacional van después: `parque_orillas.py vias.json` y `parque_detalles.py vias.json`, una sola vez cada uno; `dorso.py` con `PNA` puesta como `S` en un vias.json aparte, y `cercas.mjs`.
