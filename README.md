# El Circunvalódromo by Dr Malito

Versión web publicada en https://juego.almanejo.com

- `sitio/`: la compilación completa del juego, tal como se publica.
- `codigo/`: el código fuente. Cambiarlo no publica nada. Desde `codigo/`:
  - `npm ci` y `VITE_STAGE=circunvalar npx vite --host 127.0.0.1` para jugarlo en el computador.
  - `VITE_STAGE=circunvalar npx vite build` compila en `dist-circunvalar/`; `python3 tools/circunvalar/sitio.py https://juego.almanejo.com salida.zip` arma el contenido de `sitio/`.
  - `node --test` y `VITE_STAGE=circunvalar node --test test/circunvalar.test.js test/board.test.js test/duel.test.js test/split.test.js` corren las pruebas.
  - `node tools/circunvalar/local.mjs` sirve la compilación con el ranking y los retos sobre una base de datos de prueba. Con dos perfiles del navegador se corre contra uno mismo.
  - Retos entre amigos: `src/duel.js` (en diferido, contra el fantasma), `src/live.js` y `src/link.js` (en vivo), `src/duelMenu.js` (pantallas) y `server/duels.js` (servicio, en la misma base D1 del ranking).
  - Pantalla dividida: `src/split.js` (controles de cada jugador y carrera), `src/splitView.js` (dos vistas por cuadro) y `src/splitMenu.js` (pantallas).
  - Dirección en celular: `src/tilt.js` (giroscopio) y `src/touch.js` (joystick, botones, pedales y la pregunta al abrir). `?phone=1` muestra el modo celular en el computador.
  - Carros por desbloquear: lista `fast` y tramos exigidos en `src/unlocks.js`. Las listas de carros se ordenan solas por nombre (`src/cars/index.js`); el carro inicial es `firstCar`. Los tramos exigidos son las siete etapas originales (`unlockStages` en `src/stages.js`): las etapas nuevas no los suben.
  - Orden de las siete etapas originales (y del rally): lista `order` en `src/circunvalar/stage.js`. Si vuelve a cambiar, hay que subir `rallyOrder` y reacomodar los rallies guardados en `src/timing.js` (`arrangeRally`), y rehacer `server/limits.js`. La selección de etapas en un celular acostado está en `src/stageDeck.css`.
  - Etapas de Contrarreloj por zonas: `src/circunvalar/zones.js`. `zones` da las zonas y su orden; `cuts` son etapas cortadas de un recorrido completo (`of`, `from`, `to` en metros). Una etapa nueva necesita también foto (`public/circunvalar/stages/<id>.webp`, 1280x720), clima (`src/climate.js`) y rehacer `server/limits.js`.
  - Mapa 3D de Contrarreloj, Rally y Vuelta libre: `src/stageMap.js` y `src/stageMap.css`. Los checkpoints de salida de Vuelta libre están en `src/circunvalar/places.js`. Las calles (`src/circunvalar/streets.js`) salen de `tools/circunvalar/calles.py` (malla vial de Catastro Distrital, CC BY 4.0).
  - Botones "Veci, gásteme un tinto" (menú principal y final de las carreras) y "Mod para Assetto Corsa": enlace a Patreon y textos en `src/circunvalar/tip.js`. Con `patreon` vacío, no salen. El aviso "Pronto" se quita ahí cuando el mod se pueda descargar. Aportar no desbloquea nada en el juego.
  - Pantalla completa: el botón usa la función del navegador. Safari en iPhone no la tiene, así que ahí explica cómo abrir el juego desde la pantalla de inicio y pasa el progreso en la dirección (`src/homeScreen.js`).
  - Resolución adaptable y límite de FPS: `FrameBudget` y `FramePacer` en `src/graphics.js`; las opciones están en Ajustes, Gráficos. Con el ajuste en Auto, las calidades alta y ultra elegidas a mano no cambian de resolución.
  - Neblina de los bordes: `hazes` en `src/circunvalar/materials.js`. Solo cae sobre los edificios y el suelo de la sabana, no sobre los cerros ni el cielo.
  - Botón "Jugar en local" del menú principal: abre los modos Contrarreloj, Rally, NO VECI y Vuelta libre (`localModes` en `src/menus.js`, estilos en `src/modes.css`).
  - Vuelta libre (Free Roam en inglés) y NO VECI: `src/traffic.js` conduce el tráfico (carriles, distancia, adelantamientos, choques), `src/roads.js` dice por dónde se maneja (la avenida o los tramos `choachi-N`, solo en NO VECI, con el sentido contrario sacado de la misma vía y un ranking aparte), `src/hesi.js` cuenta los puntos (reglas en `src/hesiRules.js`, que también usa `server/scores.js` para revisar los puntajes del ranking), `src/shouts.js` tiene las frases que salen en pantalla, `src/trafficView.js` dibuja los carros, `src/radar.js` dibuja el radar de NO VECI, `src/trafficSound.js` los hace sonar y `src/roamMenu.js` tiene las pantallas. `node tools/circunvalar/trafico.mjs <curva-ciega-piezas>/models/cars <carpeta con meshoptimizer> <bogotown>/dist/autos` rehace los modelos (las motos, en `tools/circunvalar/motos.mjs`; solo salen en NO VECI, opción `bikes`), y `tools/circunvalar/trafico.html` dibuja un cuadro suelto con tráfico.
  - Monserrate y Guadalupe: `src/circunvalar/hills.js` dibuja el templo, el santuario, el funicular y el teleférico, y los ilumina de noche. `node tools/circunvalar/cerros.mjs` rehace el modelo a partir de los módulos de Bogotown (MIT, en `tools/circunvalar/cerros/`); hay que correrlo después de `mod.py`.
  - Cabina de la NPR: es la de Curva Ciega (CC BY 4.0). `python3 tools/carros/npr_cabina.py npr-cabin.glb public/carros/npr/cabina.bin` la empaca y `src/cars/bogota/nprCabin.js` la monta.
  - Camabaja escondida: `src/circunvalar/camabaja.js` la estaciona junto a la vía y `tools/circunvalar/camabaja.py` rehace el modelo para la web y para las pistas de Assetto Corsa (el sitio está en `SITIO`). `tools/circunvalar/camabaja.html` toma el camión tal como sale en el garaje.

Este repositorio es una copia pública del código. Se actualiza sola desde el repositorio donde se trabaja y se publica el juego, así que un cambio hecho aquí no llega a la página y se pierde en la siguiente actualización.

Licencias y créditos: el código es MIT (`codigo/LICENSE`) y los assets tienen licencias propias, en `codigo/ASSETS.md` y en los `credits.txt` de cada carpeta. La música de De Juepuchas es CC BY-NC-SA 4.0: no se puede usar con fines comerciales. El logotipo y las fotos de la dedicatoria no están cubiertos por esas licencias.

Basado en 1300 Rally (código MIT, assets CC BY 4.0). Las licencias están en `sitio/LICENSES.txt`.
