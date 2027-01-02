# Rondas de realismo: del mapa a las fotos y de vuelta

Esta herramienta compara el juego con fotos reales de la calle, corrige las diferencias en todo el mapa y revisa que no
queden superficies transparentes ni huecos. La idea del ciclo (medir contra la realidad, corregir una clase completa de
error, volver a mirar desde la misma cámara) viene de https://github.com/vltansky/zp. Aquí no hay código de ese proyecto.

## Correrla

Desde `codigo/`, después de `npm ci`:

```sh
pip install numpy scipy pillow pyproj embreex trimesh
git checkout b665009 -- public/circunvalar/pista public/circunvalar/cerros src/circunvalar/profiles.js
sh tools/circunvalar/ronda.sh /tmp/ronda          # usa las tablas guardadas
sh tools/circunvalar/ronda.sh /tmp/ronda fotos    # vuelve a leer Mapillary
```

- `b665009` es el mapa sobre el que se midió esta ronda (en la copia pública del código, la versión anterior a la que trajo
  esta guía). **Hay que partir de ahí**: las tablas dicen qué cambiar en ese
  mapa, y aplicarlas dos veces duplica canecas, tapas y barandas.
- Si después de esta ronda alguien cambió el mapa a mano, no lo restaure, porque borra ese trabajo. Para una ronda nueva
  sobre el mapa actual, use `fotos`: las tablas nuevas solo traen lo que todavía es distinto. Lo que sale de
  `objetos.json` se compara con los postes que ya hay, pero no con las canecas ni las tapas; quítelas antes de ese archivo.
- Con las tablas guardadas tarda unos 10 minutos. La lectura de fotos necesita una clave gratis de Mapillary en
  `MAPILLARY_TOKEN`, y tarda más la primera vez. Las lecturas quedan en la carpeta y no se vuelven a bajar.

## Qué hace, en orden

| Paso | Archivo | Qué hace |
| --- | --- | --- |
| 1 | `vias.mjs` | Escribe el eje de todas las vías, cada 2 m. |
| 2 | `fotos.py` | Toma la foto 360 más reciente cada 10 m y mira a los lados: qué hay (andén, pasto, muro, baranda, reja, separador) y a qué distancia. Mide lo mismo en el juego, con rayos desde el mismo punto, y anota las diferencias. |
| 3 | `corte.mjs` | Mide la sección del terreno a lo largo de cada vía. |
| 4 | `ronda.py quita` | Quita lo que las fotos no muestran. |
| 5 | `ronda.py pone` | Pone lo que falta: postes con cables, canecas, tapas, barandas, muros, rejas, separadores, andén y pasto. |
| 6 | `dorso.py` | Busca superficies que se ven por detrás, que en el juego son transparentes. Voltea las que están al revés y completa las que se ven por los dos lados. Con `repaso` lanza más rayos, no voltea nada y completa también las paredes de edificio que solo miran hacia adentro. |
| 7 | `luces_med.py` | Va de último. Rehace las luces de noche de las fachadas medidas para que caigan sobre sus ventanas. |
| 7 | `huecos.py` | Busca huecos en el suelo y los tapa. En los cerros solo avisa. |
| 8 | `perfil.mjs` | Rehace los perfiles de altura de las etapas. |

`mundo.py` carga la pista en memoria y lanza los rayos. Así las revisiones toman segundos y no necesitan navegador.

## Tablas

En `datos/`. Se pueden corregir a mano y volver a correr sin bajar fotos.

- `avenida.json` y `cerros.json`: un tramo por línea. `via`, `lado` (D o I según la marcha), `de` y `a` (metros),
  `regla` (qué se hace), `fotos` (cuántas lo confirman), `d` (metros desde el borde de la vía) y `alto`.
  En los muros, `piel` es la textura. Se adivina por el color de la foto y falla con la piedra a la sombra: conviene mirar
  la foto y corregirla a mano, como se hizo en Choachí 29275 y en la avenida N 3375.
- `objetos.json`: postes, canecas y tapas con su posición.

Vías: `S` es la avenida de norte a sur, `N` de sur a norte, `CAL` La Calera, `VER` El Verjón y `CHO` Choachí. **Ojo:**
`bordes.py` y `calle.py`, de las rondas anteriores, usan `S` y `N` al revés.

## Fachadas

Va aparte de `ronda.sh`, después de ella y una sola vez, sobre el mapa anterior a la ronda de fachadas (`ae69edc`; en la copia
pública, la versión anterior a la que trajo `fachadas.py`):

```sh
python3 tools/circunvalar/fachadas_fotos.py /tmp/ronda/vias.json /tmp/ronda/avenida   # mide el color de cada edificio
python3 tools/circunvalar/fachadas.py dibujos balcones /tmp/ronda/vias.json           # aplica datos/fachadas.json
python3 tools/circunvalar/dorso.py /tmp/ronda/vias.json arregla
```

- `fachadas_fotos.py` lanza rayos desde el sitio de cada foto para saber qué edificio del juego hay en cada pixel, y
  guarda el color de los que Mapillary también marca como edificio. Escribe `fachadas.npz`.
- `datos/fachadas.json` dice la clase de cada edificio. Los 306 más visibles se clasificaron **a ojo**, mirando su recorte en
  la foto: el color medido no basta para separar ladrillo a la sombra de ladrillo oscuro. Los que llevan `auto` salieron del
  color, y solo donde era inequívoco.
- La clase es material y tipo. Material: `L` ladrillo naranja, `O` oscuro, `A` ocre, `B` blanco, `G` concreto, `R` rosado. Tipo: `v`
  ventanas sueltas, `c` en cinta, `b` balcones, `p` pilares. `V` es vidrio. Las casas usan `cl`, `cb`, `co`, `ca`, `cr` y `cv`.
- `fachadas_tex.py` hace los dibujos y las ventanas encendidas de la noche. `python3 tools/circunvalar/fachadas_tex.py
  muestra.jpg` los pone todos en una hoja.

### Materiales, relieve y volumen

Se corre después de lo anterior y una sola vez, sobre el mapa de la ronda de fachadas (`1b83ca6`; en la copia pública, la
versión anterior a la que trajo `volumen.py`):

```sh
python3 -c "import sys;sys.path.insert(0,'tools/circunvalar');import fachadas;fachadas.dibujos()"   # dibujos, luces y relieve
python3 tools/circunvalar/volumen.py /tmp/ronda/vias.json            # la avenida
python3 tools/circunvalar/volumen.py /tmp/ronda/vias.json cerros     # La Calera, El Verjón, Choachí y las demás vías
python3 tools/circunvalar/dorso.py /tmp/ronda/vias.json arregla
python3 tools/circunvalar/dorso.py /tmp/ronda/vias.json arregla cerros
```

- Las paredes salen de superficies escaneadas por Poly Haven (CC0): ladrillo en `tools/circunvalar/fotos`; pañete, concreto,
  piedra y tablas en `public/ground`. Cada una se lleva al color que se vio en las fotos.
- `public/circunvalar/pista/relieve.webp` dice, para cada tipo de fachada, qué tan hondo está cada punto y dónde hay vidrio.
  `src/circunvalar/facades.js` lo usa para hundir los vanos según desde dónde se miran, darles la sombra del sol y reflejar el
  cielo. Solo corre con texturas completas: en celulares y en las calidades bajas las fachadas quedan planas.
- `volumen.py` agrega lo que se recorta contra el cielo: placas, columnas, remates, viseras, aleros, cuartos de máquinas y tanques.
  En los cerros rehace los tejados y pone a cada casa el material de su foto.
- `datos/fachadas_cerros.json` tiene las casas de los cerros clasificadas a ojo. Además de las clases de la avenida usa `cj` rojo,
  `cg` pañete sin pintar, `cp` piedra y `cm` madera; una `t` al final es un local. Las que no se ven en ninguna foto se
  reparten con esas mismas proporciones: su color es una suposición.

## Reglas para no dañar nada

- Una diferencia cuenta solo si se repite en 30 m o más y la confirman al menos tres fotos (`FOTOS` en `ronda.py`).
- No se toca nada a menos de 16 m de otra vía, para no cerrar los cruces.
- Si un tramo queda mal, agréguelo a `SALTA` en `ronda.py`, o borre su línea de la tabla, y repita desde el mapa restaurado.
- `cerros/cortes.bin` señala los triángulos de la avenida por su número. Por eso lo que se quita queda aplastado en su
  puesto y lo nuevo va siempre al final de su malla.
- Lo nuevo se une a las mallas que ya hay cerca (`une` en `mundo.py`), para no subir la cantidad de piezas por dibujar.

## Revisar

Al final, `ronda.sh` imprime cuántos rayos ven una cara por detrás y qué huecos quedan. Quedan unos pocos en bordes de
tubos, láminas y cables, que no se notan, y avisos de huecos falsos donde se ve la ciudad abajo.

Para mirar a ojo, con `VITE_STAGE=circunvalar npx vite --host 127.0.0.1`:

- `/tools/circunvalar/cotejo.html?via=norte-sur&calidad=high&clima=circunvalar` pone la cámara del juego donde se tomó
  una foto: en la consola, `shoot({s, x, y, z, fx, fz, fov})`, con el metro de la
  etapa, la posición, el rumbo y el ángulo vertical.
- Con `&dorso=1`, toda superficie transparente sale en magenta.

Después corra las pruebas:

```sh
VITE_STAGE=circunvalar node --test test/circunvalar.test.js test/cerros.test.js test/rally.test.js test/ground.test.js
```

## Lo que no alcanza

Las fotos 360 recientes cubren el 97 % de la avenida, el 90 % de La Calera, el 73 % de El Verjón y el 20 % de Choachí. Las
vías del filo, Monserrate y Guadalupe no tienen, así que ahí solo se revisan las superficies.
La herramienta corrige clases de objetos, no detalles: la forma de cada edificio sale del catastro y sus ventanas son un dibujo
que se repite. Las fachadas de La Calera, El Verjón y Choachí no se han revisado.

## Licencias

Las tablas de `datos/` se derivan de datos de los contribuyentes de [Mapillary](https://www.mapillary.com), CC BY-SA 4.0
(https://creativecommons.org/licenses/by-sa/4.0/), y se comparten con esa misma licencia. Las fotos son solo referencia: ninguna
va en el juego.

## Grafitis, primeros pisos y rendijas

Van despues de `volumen.py`, en este orden y una sola vez:

```
node tools/circunvalar/vias.mjs vias.json
node tools/circunvalar/corte.mjs corte todo
node tools/circunvalar/corte.mjs corte_cerros cerros
python3 tools/circunvalar/grafitis.py vias.json corte
python3 tools/circunvalar/grafitis.py vias.json corte_cerros cerros
python3 tools/circunvalar/pisos.py vias.json
python3 tools/circunvalar/rendijas.py vias.json
python3 tools/circunvalar/dorso.py vias.json arregla
```

- `grafitis_tex.py` dibuja nueve tiras propias de 16 m (piezas, bombas, un mural de los cerros y carteles). Ninguna copia una obra real.
- `grafitis.py` tiene la tabla `TRECHOS`, medida en las fotos: via, lado, metros, distancia, alto y estilo. Si el muro existe lo pinta por las
  dos caras; si no, lo levanta con su choque. Tambien endereza `muro_tag` y `ladrillo_tag`, que estaban de cabeza y mostraban la parte lisa.
- La v de las hojas crece hacia abajo: el piso de un muro va en la v mas grande.
- `pisos.py` pone la puerta y el porton a la altura del anden donde la loma los habia enterrado o dejado en el aire. No mueve edificios.
- `rendijas.py` cierra el espacio entre el borde de arriba del muro y el terreno de atras.

## Edificios medidos uno por uno

Van despues de `rendijas.py`, una sola vez, y al final otra vez `dorso.py vias.json arregla` y luego `dorso.py vias.json arregla repaso`:

```
python3 tools/circunvalar/sierras.py
python3 tools/circunvalar/miramonte.py
PYTHONPATH=tools/circunvalar python3 -c 'import fachadas; fachadas.dibujos()'   # solo si cambian los dibujos o los colores
python3 tools/circunvalar/medidos.py vias.json 7   # y despues 8 y 9: cada ronda tiene su tabla
python3 tools/circunvalar/luces_med.py
python3 tools/circunvalar/cai.py
VITE_STAGE=circunvalar node tools/circunvalar/corte.mjs corte todo
python3 tools/circunvalar/frentes.py vias.json corte
```

- `sierras.py` aclara el ladrillo de Sierras del Este, redibuja su fachada y pone blancas y mas gruesas las losas de los balcones.
  Tambien separa las tres torres, pone los puentes de los pisos altos y copia en la del medio los balcones anchos de la torre norte
  (`sierras.py costado` hace solo ese ultimo paso, sobre un mapa que ya tiene los puentes).
- `medidos.py` rehace 22 edificios en la ronda 7, 25 en la 8 y 42 en la 9: su tabla dice, por edificio y por lado, que dibujo y que material le toca (ventanales, terrazas,
  franjas, columnas de vidrio, reticula blanca, casi ciego, machones). Quita las losas y balcones viejos de ese lado y pone los nuevos.
  La planta y el alto son los del catastro; cuanto sobresale cada pieza es a ojo. Para agregar uno, basta una linea en la tabla de una ronda nueva.
- `cai.py` levanta el CAI de Rosales (Circunvalar con calle 76), su plazoleta, el parque de atras y su luz de noche. La planta sale de la
  ortofoto 2025 y las alturas, de cruzar nueve fotos con ella: se corrige la posicion de cada foto hasta que las esquinas del techo caen
  donde las muestra la ortofoto. Va despues de `luces_med.py`, porque agrega su propia capa de luces. Los arboles nuevos ocupan el puesto
  de los que se quitan: si se corre la numeracion, todos los demas arboles cambian de forma. Con el, la hoja a queda llena (48 de 48).
- `frentes.py` pone lo que hay entre el sardinel y los edificios: muros con machones, rejas, mallas, setos, jardineras y andenes de ladrillo.
  Su tabla se lleno a ojo con una foto cada 50 m, y cada 10 m donde hay muro, del costado derecho de cada calzada. Las distancias y los altos son aproximados. No toca
  las calles, los edificios ni los cruces con otras vias. Donde el terreno sube de golpe, el muro va en ese escalon, y lo que quede abierto
  al quitar un muro viejo se tapa. Los portones van sobrepuestos: no abren hueco en
  el muro. Va despues de `cai.py` y antes de `dorso.py`. Si se corrige la tabla, hay que recuperar primero el mapa anterior a `frentes.py`.
- `miramonte.py` levanta las casas de ladrillo claro de la curva de la Javeriana. La planta de cada casa sale de la ortofoto 2025
  (IDECA, CC BY 4.0). Las alturas salen de cruzar el angulo de cumbres y aleros en cuatro fotos de la avenida. Las casas de atras, que casi
  no se ven, usan la misma altura sobre su terreno. La porteria y la reja son aproximadas.
- El GPS de las fotos queda aqui unos 6 m corrido al oriente de la calzada: hay que corregirlo antes de comparar tamanos.
- `capas_b.py` agrega o cambia dibujos en las hojas de texturas.

## Cuando se rehacen los cerros desde Assetto Corsa

`filo.py` escribe las losas de los cerros desde cero y borra las rondas de todas sus vías. Para cambiar una vía sin perder lo demás:

1. Copie a un lado las losas de `main` (`viejo`) y trabaje en otra copia del juego con `filo.py ... --solo=geometria,plantas,choques`.
2. En esa copia corra las rondas, en este orden: `corte.mjs`, `ronda.py quita`, `corte.mjs`, `ronda.py pone`, `volumen.py cerros`, `corte.mjs`,
   `grafitis.py cerros` y `dorso.py arregla cerros`. La tabla de La Calera es `datos/calera.json`: la de `fotos.py` corregida a ojo.
3. `compone_cerros.py nuevo viejo public/circunvalar/cerros vias.json CAL,ROO` junta las dos: lo nuevo a menos de 110 m de esas vías, lo demás igual.
4. `filo.py ... --solo=cortes,bocas` y `filo.mjs`. Hay que repetir este paso cada vez que cambien las losas de la avenida.

5. `VITE_STAGE=circunvalar node tools/circunvalar/cercas.mjs`, siempre de último. Escribe `cercas.bin`, las barreras de las cercas de alambre y de las
   rejas que no tienen choque propio. También hay que correrlo cuando cambien las rejas o los choques de la avenida. Se puede repetir sin problema.

- En la tabla, `quita_obra` quita todo lo construido entre dos distancias al borde, `borde` fija a mano el borde de la calzada donde el andén está
  al ras, `tope` deja pasar muros de más de 3 m y `firme` permite ponerlos sobre pavimento.
- `bocas` arma la entrada a Choachí, la rampa del Roosevelt y su aviso para las etapas de la avenida (`boca.bin` y `boca-cortes.bin`), con los
  polígonos de `bocas.json`. Allí también van el ala blanca y azul del instituto y el muro de ladrillo que se quita.

## Vegetación y separador

- `src/circunvalar/greens.js` acerca los verdes a los de las fotos. En 233 fotos las hojas tienen 0,88 de rojo y 0,67 de
  azul por cada unidad de verde; el juego daba 0,65 y 0,30. Solo toca los verdes de árboles, matas y pasto. También
  redondea las matas, que parecían cajas.
- `separador.py vias.json corte fotos` va una sola vez, después de `frentes.py`: pone piedra y concreto fotografiados
  (Poly Haven, CC0) en los muros, cambia la piel de los del separador, agrega árboles y levanta dos muros que faltaban.
  `fotos` es una carpeta con los `_diff_1k.jpg` que nombra `PIELES`, más `concrete_layers_02`.
- El juego dejaba fuera los árboles a menos de 2,2 m de la calzada. En el separador ahora quedan si están sobre pasto.
- `dorso.py … arregla repaso desde=poses.json` busca caras transparentes desde donde se tomaron las fotos, a los dos costados.

## Costado izquierdo

- `izquierda.py vias.json corte` va una sola vez, después de `separador.py`. Lee cada calzada al revés (`Espejo`), así que
  sirven las mismas reglas de `frentes.py`. `TABLA` tiene unos 40 tramos medidos en 360 fotos: muros que aguantan el talud,
  con el pasto hasta el filo, barandas viejas de concreto, rejas, cercas, el mural de letras de S 6655 y el muro de Monserrate.
- La capa `mural2` ya no es un dibujo: arriba es pintura blanca escurrida y abajo gris oscura, para el mural y las barandas.
- `ARBOLES` llena los bosques que en las fotos tapan la ciudad detrás de esas rejas. Las matas se copian de las que ya hay.
- Las cercas y rejas nuevas son barrera a toda su altura.

## Murales

`murales.py vias.json corte`, una sola vez después de `izquierda.py`. Va por paneles: cada uno dice en qué metro empieza y qué pieza lleva (`PZ`).
`murales_tex.py` pinta los doce paneles propios que ocupan la capa `mural1`; la última celda son tiras de color para los letreros, que van en
polígonos y se leen nítidos de cerca. Ninguno copia una obra: se toman el tema y los colores. Los letreros sí dicen lo que dicen en la calle.
`talud` tapa con pasto el corte vertical del terreno, `doble` es el muro de dos pisos con reja y `sobre` pinta paredes que ya están (el paso bajo el puente y los paisajes del muro de ladrillo).
Los muros pintados viejos están en la clase de las casas y sus espaldas miden más de 5 m: por eso el script los marca en `K.viejo` antes de quitarlos.
Después van `dorso.py vias.json arregla repaso` y `cercas.mjs`.

## Tramos que faltaban

`tramos.py vias.json corte`, una sola vez después de `murales.py`: escaleras, murales y gaviones del Parque Nacional (N 1662 a 1784), el talud de N 2640,
la reja de lamas, las ranuras del túnel y las jardineras de S 327 a 562, y el parqueadero de ladrillo de N 7464, con el terreno rebajado para que quepa.
Reusa la tabla de `frentes.py` y las piezas de `murales.py`. Las calles no se mueven al rebajar el terreno. Después van `cercas.mjs` y `dorso.py vias.json arregla repaso`.

## Árboles de las orillas

`arbolado.py vias.json corte carpeta [carpeta...]` compara, vista por vista, cuánto tapan las copas en la foto y en el juego, y siembra donde faltan.
Se corrió dos veces: con 1.233 vistas (al frente cada 40 m y a los lados) y otra vez con las 188 que seguían cortas. Repetir más no sirve: donde aún falta no hay sitio libre.
Después, con las 575 vistas de frente: `--quita` rebaja o encoge el árbol que sobresale de la línea de copas de las fotos y tapa la ciudad, y luego `--fondo`
siembra de 13 a 27 m adentro del lote. La diferencia con las fotos bajó un 13 % en las 150 vistas que cambian. No toca nada a menos de 400 m de la boca de Choachí.
`src/world/woodland.js` adelgazaba o quitaba los árboles junto a la calzada para que las ramas no dieran en el parabrisas. En la avenida
ahora son como los podados de la calle: el tronco limpio sube hasta 3,7 m sobre la vía y la copa pasa por encima del carril de la orilla.
El juego apoya cada árbol en el suelo y no lee la altura de la tabla: para quitar uno se pone su alto en negativo (h), no se hunde. Así los demás guardan su forma.
Si cambia lo que se ve desde el metro 2467 de la calzada sur-norte, hay que rehacer el título con `titulo.mjs`.

## Edificios reconocibles del centro

`hitos.py` rehace, uno por uno, los edificios que se reconocen desde la avenida: Residencias Fenicia, Torres Blancas, BD Bacatá, Hotel Tequendama, Hospital Militar (el bloque de 13 pisos), Fonade, Avianca, San Martín, Torres del Parque, CityU y World Service. También pone el aviso de la torre Davivienda sobre el concreto del último piso; el resto de esa torre no se toca.

- Plantas y pisos: `datos/hitos.json`, de Catastro (CC BY 4.0). Formas, colores y ventanas: dibujos propios (`hitos_tex.py`), hechos mirando fotos de Mapillary; ninguna foto entra en el juego.
- Los dibujos van en una hoja aparte, `h` (`h0.webp`), y sus ventanas encendidas en la segunda página de luces (`luces1.webp`, desde la capa 64). Caben tres más en la fila que hay y 64 en total.
- Se corre una sola vez sobre el mapa anterior. Para repetirlo: recuperar `z-2.bin`, `z-3.bin`, `lejos.bin`, `luces.bin` y `src/circunvalar/pista.js`. Para cambiar solo dibujos: `python3 tools/circunvalar/hitos.py dibujos`.
- Fenicia sale en el fondo del título: después hay que correr `node tools/circunvalar/titulo.mjs`.
- Aproximado: la altura de cada piso, el reparto de ventanas prendidas, el remate de Bacatá y CityU y las fachadas que no se ven en fotos.

## Edificios de la Javeriana

`javeriana.py` rehace el Edificio Barón, la torre de laboratorios de Ingeniería, el edificio de Ciencias (Félix Restrepo), Teología (Pedro
Arrupe) y Ciencias Sociales (Manuel Briceño). Sus dibujos son propios (`javeriana_tex.py`) y van en la hoja `h`, después de los de `hitos.py`.

- Plantas: Catastro y la ortofoto 2025 (IDECA, CC BY 4.0); la de Ciencias, © contribuyentes de OpenStreetMap (ODbL). Las alturas se midieron en una foto
  aérea del campus, después de ubicar su cámara con nueve puntos del suelo: el error es de cerca de un metro. Las fotos son solo referencia.
- Se corre una sola vez sobre el mapa anterior. Para repetirlo: recuperar `z-1.bin`, `lejos.bin`, `luces.bin` y `src/circunvalar/pista.js`.
- No cambia choques ni rejas, así que no hace falta `cercas.mjs`.
- Aproximado: las fachadas que no salen en fotos, el reparto de ventanas prendidas, las láminas de cobre de Ciencias y sus apoyos en el suelo.

## Demarcación

`demarca.py vias.json corte`, una sola vez: vuelve a dibujar las flechas de `pintura.webp`, que medían 26 cm de ancho, pone la flecha de giro en la
celda que estaba libre y agrega las flechas, letreros y zigzags de paradero que se ven en las fotos y faltaban. La hoja de pintura quedó llena.
La pintura se veía gris azulada porque solo la alumbraba el cielo: `materials.js` le sube el tono hasta el blanco de las fotos.
La cebra de La Calera (S 11170) es de `cerros/boca.bin` y no usa esa hoja.

## Andenes

`andenes.py vias.json corte fotos`, una sola vez: cambia el adoquín limpio por losas de concreto viejo, con manchas, tierra, grietas y pasto en las juntas,
hechas con superficies fotografiadas de Poly Haven (CC0). En la avenida las losas van a escuadra con la calzada. También aclara los sardineles y postes (`concreto`).
Los patios (`patio`) se compararon con la ortofoto 2025 de IDECA: están donde hay techos y patios, así que solo cambió el material.

## Asfalto y pasto de las orillas

Medido en el centro del carril de 44 fotos y 44 cuadros del juego: la foto da 119, 114, 111 y el juego daba 98, 96, 96.
`road.js` (`PAVED`) aclara y entibia las cuatro capas de asfalto de la avenida; en 12 vistas quedó en 120, 115, 110 contra 121, 115, 112 de la foto.
La pintura del piso sube igual para no perder contraste. El pasto de las orillas (`pasto` y `prado`) es más claro, con parches secos,
y ya no crecen encima las matas oscuras sueltas: `bed.js` lo marca como podado. Los recorridos de los cerros no cambian.

## Orillas de pasto que eran monte

`orillas.py vias.json corte`, una sola vez. En 575 fotos (una cada 40 m por calzada) se proyectaron puntos del suelo a 1 a 9 m del borde para ver
dónde hay pasto y hasta dónde llega; las que en el juego eran monte se revisaron a ojo. Quedaron 27 tramos: las caras de `bosque` pasan a `pasto`
con un filo ondulado y las matas de encima se encogen, sin mover ni renumerar nada. La ortofoto no sirvió sola: confunde copas lisas con pasto.

## Setos

`setos.py vias.json corte`, una sola vez, y después `cercas.mjs`. Repinta la capa `seto` con el verde de las fotos, menos vivo y con brotes y ramas secas.
Entre S 7980 y 8036 pone delante la malla de las fotos. De ahí a S 8285 las fotos muestran baranda y un prado abierto con las casas al fondo:
quita el seto y su remate, sigue la baranda desde S 8070, después de la bocacalle, y encoge los árboles, sin renumerar nada.

## Cielo de la mañana

`azure` en `climate.js` y `sky.js`: donde la foto del cielo es azul se pone el azul medido en 96 fotos de la avenida, (107, 164, 222) en pantalla,
y las nubes junto al sol guardan su relieve. Vale para la mañana y el mediodía despejados; con neblina se apaga y el atardecer, la noche y la lluvia no lo usan.
`cotejo.html?clima=midday.mist` pinta los cielos de los circuitos.

## Bocacalles

`bocas.py vias.json corte`, una sola vez, y después `cercas.mjs`. Quita la baranda que tapaba la entrada de N 7951 a 7980 y pinta sus franjas amarillas y su cebra,
la cebra de N 7450, la cuña blanca de N 7205 y las dos flechas de N 3604. Una barra que caería fuera del asfalto no se pinta y sale en la lista `fuera`.
También vuelve sólidas las barreras rojas y blancas (capa `cierre`) que cierran las calles laterales: 684 choques nuevos al final de la tabla, porque el carro las atravesaba.

## Las vías de los cerros

Se comparan con 84 fotos de Patios, El Verjón y Choachí. El asfalto, el matorral y los taludes están en el código; los techos de las casas y la vía a Patios tienen script del mapa.

- `src/world/road.js`: en las etapas que mezclan asfalto y destapado, el relieve de piedra es solo del destapado; sobre el asfalto se veía como un empedrado. `HILL_PAVED` da el tono pardo de las fotos.
- `src/circunvalar/materials.js`: la hojarasca de pino junto al sardinel es de un pardo apagado, no rojiza.
- `src/circunvalar/fields.js`, `thickets`: matorral contra la vía. `hedged` dice en qué metros de cada vía lo muestran las fotos y en qué parte de los dos costados. Deja libres los primeros dos metros, donde están las señales, y los patios de las casas. En celular siembra la mitad.
- `settled:true` en `hillStages.js` deja una etapa como estaba. Lo usa Las Monas a Bogotá.
- Para comparar, `cotejo.js` acepta `atras` en cada pose: los metros que el carro queda detrás de la cámara. Con 9 la vegetación cercana sale con todo su detalle; con 40, el valor de siempre, desaparecen matas cercanas.
- `src/circunvalar/fields.js`, `shadeCuttings`: los taludes. La tierra y la roca salen donde el terreno es empinado, con bordes irregulares, y sus capas se pintan de pie desde los dos costados en vez de estirarse cuesta abajo.
- `aleros.py`: los techos de todas las casas de los cerros. Recorta cada techo a la planta real de la casa, quita los picos y los hastiales sueltos, y cierra con pared el borde del corte. Corre primero, una sola vez sobre el mapa publicado.
- `patios.py vias.json`: la vía de la Calle 92 a Patios. Las tablas `PISOS`, `MUROS`, `SETOS`, `MALLAS` y `FRANJAS` van en metros desde la Calle 92, con `I` y `D` vistos por quien baja a Bogotá. Pone pisos de concreto frente a los negocios, muros, setos, mallas, franjas blancas, el puente y el paradero. Donde el terreno sube junto al sardinel no pone piso, salvo en `PLAZOLETA`, que primero se nivela. Corre después de `aleros.py`, una sola vez.
- `pasarelas.py vias.json cerros` y `pasarelas.py vias.json avenida`: los puentes peatonales del metro 4464 de la vía a Patios y de los metros 3158, 3578 y 5729 de la Circunvalar (calzada sur). Ver `norte/LEEME.md`. Corren una sola vez, después de `patios.py`.
- `piedras.py texturas` y `piedras.py vias.json`: las ventas de piedra entre los metros 2590 y 2815 de la vía a Patios, según fotos cada 14 m: bloques de arenisca, arrumes de laja, fuentes, estatuas, casetas y telas. Empareja primero la franja de tierra. Las cuatro piedras y las tablas rojas son dibujos propios en la segunda fila de `cerros/b2.webp`. Corre una sola vez, después de `pasarelas.py cerros`.
- `negocios.py pinturas` y `negocios.py vias.json`: casas y negocios entre los metros 3346 y 3574 de la vía a Patios, según fotos cada 16 m por los dos costados. Quita las casas genéricas de la primera fila con sus choques, empareja la franja y arma las nuevas con la clase `Casa` (muros, ventanas, rejas, aleros, techos). Las dieciséis pinturas gastadas y el vidrio son un dibujo propio en el último cupo de `cerros/b2.webp`. También quita de `horizonte/bogota-torres.bin` una torre lisa de la ciudad de fondo que quedaba encima del edificio blanco: si se vuelve a correr `horizonte/arma.py`, hay que repetir `negocios.torre`. Corre una sola vez, después de `piedras.py vias.json`.
- `equis.py`: las X amarillas de los cruces, en la Circunvalar (17) y en La Séptima (22). Un marco y una sola X de esquina a esquina, calcados de la ortofoto 2025 de IDECA (o la de 2020 donde esa no sirve). Quita las cuadrículas viejas, las rayas de carril y las cebras que quedan debajo, y pone asfalto liso. Si la calzada del juego es más angosta, la X se angosta con ella. Corre una sola vez, al final.
- `portones.py firmas` y `portones.py vias.json`: lo mismo entre los metros 3578 y 4222, con fotos cada 24 m: toldos a rayas, quiosco redondo de palma, portones de teja, tiendas, ferretería, casa de balcones, muro de piedra rosada con concertina y muro de ladrillo claro con ocho grafitis de palabras inventadas (dibujo propio, capa `firmas` de `cerros/c1.webp`). `hunde` baja el terreno 10 cm bajo los pisos nuevos para que no asome. También quita las torres lisas de la ciudad de fondo a menos de 250 m de esta vía. Las matas y pinos van en `arboles.bin`. Va después de `negocios.py`.
- `vereda.py vias.json`: lo mismo entre los metros 4290 y 5756, hasta el Alto de Patios: potreros con cerca, tiendas junto al puente peatonal, edificio de vidrio con mural, fonda de piedra, torreón rojo, ventas de piedra, de materas y de casas para perro, chalets, muro de ladrillo con calado y muros con portón de teja. Usa las clases de `portones.py` con otras listas. `CERCADO` quita también las cercas de postes que cruzaban las entradas. Los taludes tapados de matas llevan arbustos de clase 33 en `arboles.bin` (mata cerrada desde el piso; las clases 12 a 15 se vuelven árbol de tronco a menos de 6 m de la calzada). Va después de `portones.py`.
- `letreros.py` y `lugares.py vias.json`: los lugares que se piden por su nombre entre la Calle 92 y Patios: Tramonti sobre su muro de piedra (metros 756 a 872), La Paloma (1276 a 1452), Sabotagge (3296 a 3328), Kaoma (3521), Casa Brava (3661), la entrada a Arboretto (4986) y Casa Emiliano (5434). `letreros.py` dibuja veinte nombres en la capa `letreros` de `cerros/b2.webp`, con letra y colores propios, sin logotipos. `terraza` sube el terreno detrás del muro y quita los triángulos que asomarían delante. Va una sola vez, después de `vereda.py`; luego `dorso.py` y `luminarias.mjs`.
- `atravesados.py vias.json [quita]`: busca triángulos de la ortofoto lejana que cruzan una calzada a más de un metro de altura, y con `quita` los borra. Quitó el de la rampa de la Calle 92, donde empieza la subida a Patios. Ese triángulo también había levantado 15 cm la rasante que `filo.mjs` midió ahí (`mends` de RAM en `turns.js`), y se corrigió a mano. Conviene correrlo cada vez que se rehaga `cerros/`, antes de `filo.mjs`.
- Después de todos, `dorso.py vias.json arregla cerros` agrega el otro lado a lo que se vería transparente. Tarda unos dos minutos: si se corta a la mitad, hay que volver a empezar desde el mapa publicado (`git checkout HEAD -- public/circunvalar/cerros`).

## Estaciones de combustible

`estaciones.py` hace las 25 estaciones que están en pie junto a las vías del juego: once en la Séptima, una en la Circunvalar con 85, dos en Patios,
dos en Choachí, cinco entre La Calera y Guasca (con la de El Salitre), dos en Guatavita, una en Sesquilé y una en la Autopista (Rumbos). Quita la
casa genérica que ocupaba el lote, con sus choques y árboles, y pone marquesina, islas con surtidores, tótem de precios, tiendas, jardineras, piso,
flechas y luces. Corre al final de todo, una sola vez, desde los archivos que dejan los demás scripts:

```sh
python3 tools/circunvalar/estaciones.py            # todas; con el nombre de una zona, solo esa. Tarda unos 30 segundos
python3 tools/circunvalar/estaciones.py dibujos    # solo las texturas
```

- `datos/estaciones.json`: cada estación en metros de su zona. `copias` la repite en la zona vecina cuando dos mapas muestran el mismo sitio (Patios,
  Altos, El Salitre y Guasca). `quita`, `limpia` y `conserva` dicen qué se borra: sin ellos, todo lo que cabe entero en `lote`.
- `estaciones_tex.py`: un atlas propio, `pista/estaciones.webp`, que se pinta por las dos caras. Encendido, ocupa las capas 96 a 99 de la hoja de luces.
- Al quitar una casa, a la vecina le faltaba la pared del lado: `culatas` se la pone, y las paredes a menos de 25 m se ven por los dos lados.
- Real: sitio, planta y marca (ortofoto 2025, OpenStreetMap y fotos de 2024 a 2026). Aproximado: altura, número y puesto de los surtidores, tiendas de los
  pueblos y precios. La de El Salitre no tiene fotos y lleva un nombre inventado. La de la Calle 186 estaba en obra en las fotos.
- No van la Esso de la Calle 106 ni la Terpel de la 127: en 2026 son lotes cerrados.

## Árboles, orillas y pasto

Todo esto se dibuja al cargar. El único archivo es la lámina de hojas.

- `src/circunvalar/arboles.js`: eucalipto (dos), acacia (dos), urapán y roble, con tronco, ramas y copas abiertas. Una sola lámina de hojas de 2048 × 1024,
  `public/ground/hojas.webp`, armada por `hojas.py` con hojas fotografiadas de Poly Haven (CC0). El celular dibuja la suya, de 1024 × 512, y no la baja. Ocupan los puestos 4, 6, 8, 10, 11 y 12 de la colección de árboles. `looks()` decide qué se ve en cada sitio: los altos y
  apartados son eucaliptos por grupos, y parte de los pinos son cipreses. El sitio, el choque y la sombra de cada árbol siguen saliendo de su clase de siempre.
- `fields.js`: la textura de cobertura lleva en su segundo canal la distancia al asfalto. Con ella se pinta la franja que se corta junto a la vía, el
  borde seco y la tierra con hojas debajo de los árboles, igual en las tiras de la vía y en la ortofoto, para que no se vea la unión.
- `pasto.js`: pasto corto de verdad alrededor de la cámara, en los prados y hasta el borde del asfalto. Son matas de nueve hojas, de un triángulo cada una, en celdas
  de 3 m que se siembran a medida que el carro avanza; van en una sola llamada de dibujo y son menos cuanto más lejos. El color sale del mismo cálculo del suelo
  (`shadeLand`), para que no se note dónde terminan. No hay en celular, en gráficos bajos ni en Las Monas. `survey.slab` dice dónde hay concreto: andenes, losas y
  cunetas puestas encima del suelo (`laidOver` en `bed.js`), para que el pasto no las atraviese. La idea de que el pasto viaje con el carro se vio en Trocha Simulator; el código es propio.
- `world/woodland.js`, solo donde `w.native`: cada árbol alto tiene ramas de verdad hasta 70 m en gráficos altos (antes 52) y cada arbusto hasta unos 31;
  de ahí en adelante es una tarjeta, con hojas finas encima (`leafClutter()`). Al acercarse, las ramas se llenan detrás de la tarjeta y esta pierde las
  hojas por puñados, sin trama de puntos. Los arbustos lejanos llegan a 250 m en alto (antes 128).
- `keepsLook(w)`: el descenso de Las Monas a Bogotá conserva lo que tenía. Comprobar que siga idéntico, píxel por píxel, después de tocar esto.

## Cercas vivas, bosque y cables

- `norte/guasca_orillas.py` pone las filas de ciprés, los setos recortados y las tapias con teja de la vía a Guasca (29600 a 33000), según las fotos.
- `norte/guatavita_orillas.py` pone el andén y la cuneta de concreto de la vía de Guatavita a Guasca (NOR 18800 a 28900), sus bosques altos, tapias y setos,
  según 94 fotos. Bajo el concreto quita los flecos de pasto seco. Va una sola vez; luego `dorso.py` con las filas de ese tramo y `luminarias.mjs`.
- `norte/autopista_orillas.py` hace lo mismo entre la Autopista y Guatavita (NOR 2100 a 18700), según 166 fotos, y agrega tapias de adobe, taludes cortados y
  barandas de lámina, y las rayas en las calles de los dos pueblos. Quita el alambrado que quedaría delante de una tapia y escribe `src/circunvalar/orillas.js`, donde `fields.js` no siembra matas.
- `norte/guasca_cuchilla.py` hace lo mismo entre Guasca y La Cuchilla (NOR 31100 a 43370), según 211 fotos: hileras de árboles, setos, cortes de roca y el
  monte andino que cierra la vía desde el metro 39280. En `cobertura.bin` pasa a bosque lo que estaba como potrero o páramo junto a la vía. Las dos etapas
  llevan `scrub` (hillStages.js): matorral oliva en vez de pajonal dorado, y roca gris con musgo. Las demás zonas de páramo no cambian.
- `norte/pueblos_blancos.py` encala las casas de Sesquilé y Guatavita y les pone teja, cambiando solo la capa de cada pared. Va después del anterior.
- `bosque.py` cierra con árboles la ladera detrás de la baranda de la Circunvalar (S 7785 a 7905): en las fotos no se ve la ciudad desde ahí.
- En `arboles.bin`, las clases desde 64 son las mismas más 64, con suerte propia: agregar filas así no cambia la forma de ningún otro árbol. La 127 es
  un ciprés de cerca, cerrado hasta el piso, y la 126 un eucalipto delgado, aunque quede junto a la vía.
- `src/circunvalar/wires.js` saca de los mapas los cables y alambres de menos de 5 cm y los dibuja como cintas que miran a la cámara, de un píxel como
  mínimo. Antes se partían en puntos a los 30 m. Además pesan menos: una fila por tramo en vez de hasta doce vértices.
- La línea amarilla de las vías de la sabana es más ocre (`AGED_LINE` en road.js), como en las fotos.

## Arbustos, luz del bosque y túneles

- Los arbustos eran bolas lisas. `arboles.js` los reemplaza (puestos 7 y 14) por matorrales con hojas desde el suelo y borde disparejo. Cuestan los mismos triángulos.
- En 38 fotos de la Circunvalar el follaje es cerca de un tercio más claro que el del juego: subió la luz de copas, matas y suelo del bosque solo en la avenida
  (`woodland.js`, `greens.js`, `materials.js`).
- `src/circunvalar/tunnels.js` apaga la luz dentro de los dos pasos subterráneos (S 380 a 428, N 11346 a 11408). Las luces del carro no se apagan.
- `laminas.py`: lámina gris entre machones (S 5310 a 5515) y respaldo de concreto de las barreras amarillas vistas desde la calzada de abajo.

## Pintura, remiendos y paraderos de La Séptima

- `norte/septima_pintura.py vias.json`: las marcas del piso entre la Calle 92 y la 170, leídas metro a metro de la ortofoto 2025 de IDECA. Quita las líneas
  blancas pegadas al andén, que en la calle no existen, y pone CARRIL BUS, la línea blanca y la naranja de ese carril, los zigzags de paradero, flechas, 30, 50,
  DESPACIO y las zonas escolares. Son trazos de la malla `marca`, sin imágenes. Una sola vez, después de `equis.py`.
- `norte/septima_paraderos.py vias.json`: 47 paraderos del SITP junto a los zigzags que no tenían. El aviso es un dibujo nuestro. Una sola vez, después del anterior.
- Remiendos del asfalto (`PATCHED` en `road.js`): rectángulos más oscuros o más claros, de uno o dos carriles, solo en La Séptima. Sus sitios son sorteados.

## Peso de lo que se dibuja

- `src/circunvalar/thin.js`: sardineles, remates de muro y marcos de ventana (menos de 45 cm de ancho y de 1,6 m de alto) se dibujan hasta unos 260 m de su
  manzana y no hasta 700 o 2600 m, donde miden menos de un píxel. No cambia los archivos del mapa. Medido en calidad alta: La Séptima (SET 4000) de 1.165 a 953 mil
  triángulos, la Circunvalar (N 7000) de 2.134 a 1.974 mil, con la imagen igual salvo 3 píxeles.
- `frailejones.js`: una mata de 36 triángulos en vez de 162 para todo el páramo, y las hojas completas solo a menos de 30 m. Al norte de Guasca baja de 771 a 228 mil.
- "Las Monas - Bogotá" no usa ninguna de las dos cosas (`keepsLook`) y queda idéntica.
- `src/world/weld.js`, solo en el visor: cada bloque unido se ordena en celdas de 96 m (384 m la ciudad lejana) y se saltan las que quedan fuera de la vista.
  En calidad de visor, N 7000 baja de 1.324 a 899 mil triángulos, SET 4000 de 500 a 416, CAL 2600 de 713 a 659 y CHO 16800 de 248 a 230, con las mismas llamadas.
  En celular y computador no se usa: partir ahí la ciudad lejana quita 10 % de triángulos pero sube 29 % las llamadas.
- Unir en los archivos los sardineles partidos en pedazos de 2,4 m se probó y se descartó: La Séptima bajaba 5 % y los cerros subían 3 %.

## Separador de la 170 y loma de la 116

- `norte/septima_separador.py vias.json`: muro bajo entre las dos calzadas (SET 858 a 1064), y en SEN 7336 a 7534 muros con grafitis nuestros, cerca de alambre,
  arbustos y árboles donde había una loma pelada. Una sola vez, después de `septima_paraderos.py` y antes de `dorso.py`, que aquí solo cambia las hojas
  `z--1_-2` y `z--1_-4`.

## La Séptima de la Calle 170 a La Caro

`norte/septima_rural.py` cambia los dos costados entre SEN 11560 y 18950 según 50 fotos de 2025, una cada 150 m. Primero `quita()` saca los muros, setos y rejas que el mapa había repartido al azar.
Después pone muros con grafitis propios, tapias de piedra, monte al pie del cerro, bahías de tierra, cortes de roca, cunetas y el separador amarillo y negro. Los metros son aproximados a unos 30 m.

- **Asfalto y raya**: la capa `asfalto_choachi` solo se usa en ese tramo de La Séptima. `road.js` la aclara hasta el gris de las fotos (mediana 110 de 255) y envejece la raya amarilla.
- **Tierra y roca**: en La Séptima, `grava` es tierra parda y húmeda (`materials.js`) y `roca` es piedra parda (`shadeCuttings` en `fields.js`).
- **Peso**: el tramo queda con 0 a 5 % más triángulos que antes.
- **Orden**: después de `septima_separador.py` y antes de `dorso.py`. De lo que reescribe `dorso.py` se dejan solo las losas que el script tocó (z--1_0 a z--1_7).

## Autopista Norte de La Caro a Sesquilé

`norte/autopista_rural.py` llena las orillas de `TCN` y `TCS` y el separador según 320 fotos de 2024 y 2025, una cada 170 a 300 m. Las tablas `NORTE`, `SEPARADOR` y `SUR` dicen de qué metro a qué metro va cada bosque; `SETOS`, `TAPIAS` y `TALUDES`, lo demás. Los metros son aproximados a unos 80 m.

- **Berma y grietas**: `road.js` (`SHOULDER`) aclara la berma con polvo y dibuja grietas y juntas selladas con alquitrán, sin texturas ni triángulos nuevos. La distancia al borde la calcula `verges` en `scene.js` al cargar.
- **Ciruelos rojos**: la clase 125 de `arboles.bin` es el arbusto de hoja roja del separador.
- **Polisombra**: las paredes blancas de tres cultivos pasan a la malla negra de las fotos (`CULTIVOS`).
- **Pasto**: el separador y las orillas de esta vía son más verdes que los de la vía a Guasca (`green` en `fields.js`).
- **Orden**: después de `estaciones.py` y antes de `dorso.py`. Se corre una sola vez.

## Vía a Choachí de Las Monas a Choachí

`norte/choachi_orillas.py` cambia las orillas de `CHO` desde el metro 9300 según 191 fotos de 2024, una cada 100 a 150 m. Antes del 9300 no toca nada: es la vista de "Las Monas - Bogotá".
Las tablas dicen de qué metro a qué metro va cada cosa: `BOSQUES`, `CUNETA`, `TAPIAS`, `SETOS`, `TALUDES` (paredes de roca) y `CABEZALES` (cabezales amarillos de alcantarilla). Los metros son aproximados a unos 80 m.

- **Raya**: una sola línea amarilla (`SINGLE_LINE` en `road.js`), en las etapas con `wild` de `hillStages.js`.
- **Tierra, roca y matorral**: `wild` en `fields.js` da tierra parda, arenisca gris por capas con musgo y matorral más oscuro.
- **Pie del talud** (`escalon`): parte las aristas que suben desde la vía para dejar una franja plana donde va la cuneta. Lo decide cada arista, no cada triángulo: así los dos vecinos se parten igual y no queda grieta.
- **Taludes sin facetas** (`suaviza`): promedia las normales entre las losas de suelo y las de ortofoto.
- **Orden**: después de los demás scripts de `cerros` y antes de `dorso.py`. Parte siempre de los mapas de `main` anteriores a él; no se corre dos veces encima.

## Casas y negocios de la vía a Choachí

`norte/choachi_casas.py` pone lo que las fotos de 2024 muestran junto a `CHO`: nueve casas y negocios (metros 12450 a 35007), la baranda amarilla del puente y su parapeto (19010 a 19239), un muro de colores (20104) y la pintura del piso (DESPACIO, zona escolar, resaltos y estoperoles). Los negocios van sin nombre.

- **Lotes** (`LOTES`): empareja el terreno del costado del valle, quita las casas genéricas, alambrados y árboles de cada uno y le pone piso. Los postes de luz, cables y señales se quedan.
- **Colores** (`CAMPO`): cuatro pinturas de pared en la columna 15 de `pintura_vieja` (`cerros/b2.webp`), que estaba vacía: no agrega memoria. Si se corre `negocios.py pinturas`, hay que repetir `choachi_casas.py pinturas`.
- **Orden**: `choachi_casas.py pinturas`, `choachi_casas.py vias.json` (una sola vez, después de `choachi_orillas.py`) y `dorso.py`.
- **Las que faltaban** (`norte/choachi_casas2.py`, una sola vez, después de `choachi_casas.py`; luego `dorso.py` y `cercas.mjs`): contenedor, cerramiento de polisombra con choque, arrume tapado, bolardos y luminaria solar (17000, costado derecho); bahía y paradero (16980); casa rosada de la curva (22975), de la que las fotos solo dejan ver el techo y una pared; casa amarilla (33169), casa hundida de tejado rojo (33222) y parador de dos pisos (33258). Sale la baranda metálica del 33150 al 33278, que no está en las fotos, y el reductor del 17006 pasa al 17023. Sus tramos sin matas se anotaron a mano en `src/circunvalar/orillas.js`.

## Vía de El Verjón, de La Virgen a Las Monas

`norte/verjon_orillas.py` cambia `VER` del metro 2720 al 10380 según 97 fotos de 2024, una cada 110 m. Desde el 10380 no toca nada: ahí empieza lo que se ve en "Las Monas - Bogotá".

- **Asfalto** (`VIEJO`, `SIN_RAYA`): sin rayas pintadas, gastado y con tierra en los bordes (`OLD_ROAD` en `road.js`, solo en las etapas con `wild`). Del metro 5215 al 7310 las fotos sí muestran rayas blancas y sardinel, y se quedan.
- **Cunetas y sardineles** de concreto del asfalto viejo: la cuneta pasa a tierra con pasto (`destapado_pasto`, que sigue contando como vía) y el sardinel a pasto, sin mover un punto de la malla, así que no dejan huecos.
- **Barandas metálicas**: las fotos no muestran ninguna. En su lugar va una cerca de estacones y alambre, con su choque; donde ya había una detrás, basta esa.
- **Potreros** (`POTREROS`): `cobertura.bin` pasa a pasto corto, se quitan árboles y matas (`orillas.js`) y se cierra con cerca. En las etapas con `wild` el pasto de los potreros va cortado (`meadow.js`, `fields.js`, `flora.js`).
- **Orden**: una sola vez, después de `choachi_casas.py` y antes de `dorso.py`. Al final, `VITE_STAGE=circunvalar node tools/circunvalar/cercas.mjs`.

El primer tramo, de la vía a La Calera a La Virgen (`VER` 0 a 2690, que usa el rally Canelazo), sale del mismo script con `entrada`, según 22 fotos: todo el asfalto sin rayas, un muro de piedra del metro 236 al 392 y otros dos más cortos, y el potrero de La Virgen. `worn` en `hillStages.js` da el asfalto viejo y el pasto corto a las etapas que pasan por aquí sin cambiar el resto de sus taludes.

`norte/verjon_casas.py` pone cuatro casas de las fotos: gris azul (metro 99), naranja (2487), roja de tablas (3486) y de ladrillo (3727). `CASAS` en `verjon_orillas.py` deja sus frentes sin matas.

Orden: `verjon_orillas.py vias.json`, `verjon_orillas.py vias.json entrada`, `verjon_casas.py vias.json`, `dorso.py` y `cercas.mjs`.

## Vías del Parque Nacional

`norte/parque_orillas.py` cambia `PNA` entero (la vía del parque y su tramo de la Carrera 5) según 32 fotos de Mapillary de 2018 a 2022 y siete panorámicas de 2025, que solo cubren la Carrera 5.

- Prado cortado bajo los árboles (`PRADOS`): el suelo pasa a la lámina `prado` y `cobertura.bin` a 5, que es prado de ciudad. Ahí no nacen matas, helechos ni hierba alta, y el pasto queda verde hasta el asfalto (`fields.js`, `flora.js`, `meadow.js`).
- Árboles bajos reemplazados por menos eucaliptos y pinos altos. Los viejos quedan con alto negativo y los nuevos van al final con la clase más 64.
- Barandas metálicas con choque, muros bajos de piedra, llantas enterradas en la curva del metro 590, una sola raya amarilla del 1886 al 2150, bandas de los reductores y el óvalo de 30.
- Los muros de la Carrera 5 (884 a 1112) bajan a 95 cm, con su tapa y el talud de atrás.

Esta vía vive en `pista/`, que `cortes.bin` cita por número: nada se borra, lo que sobra se encoge a un punto. Un triángulo no puede tener vértices de dos láminas, porque la capa se interpola y muestra las de en medio (salían franjas de grafiti en el pasto): los que cambian reciben vértices propios.

Para revisar las caras por detrás desde esta vía, `dorso.py` se corre con un `vias.json` cuya `S` es `PNA`; con el normal solo mira desde la avenida. Después, `cercas.mjs`.

Dibuja 4 a 13 % menos triángulos en el Quest.

`norte/parque_detalles.py` va después: baja a 95 cm el muro de la esquina del puente peatonal (836 a 906) con su talud, pone la malla con choque y los pinos del costado derecho de la Carrera 5, la escalera de piedra del metro 1434 y el DESPACIO del 1926, hecho de trazos sobre la lámina de pintura. Pesa lo mismo.
