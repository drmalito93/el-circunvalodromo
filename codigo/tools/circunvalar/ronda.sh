#!/bin/sh
# Una ronda de realismo: fotos -> diferencias -> correcciones -> revision. Guia: tools/circunvalar/REALISMO.md
# Uso, desde codigo/: sh tools/circunvalar/ronda.sh carpeta [fotos]
# Con `fotos` vuelve a leer Mapillary. Sin nada, usa las tablas guardadas en tools/circunvalar/datos/.
set -e
export VITE_STAGE=circunvalar
D=$1; H=tools/circunvalar
mkdir -p "$D/avenida" "$D/cerros"
node $H/vias.mjs "$D/vias.json"
if [ "$2" = fotos ]; then
  python3 $H/fotos.py "$D/vias.json" "$D/avenida" S,N
  cp "$D/avenida/indice.json" "$D/cerros/"
  python3 $H/fotos.py "$D/vias.json" "$D/cerros" CAL,VER,CHO
  cp "$D/avenida/tabla.json" $H/datos/avenida.json
  cp "$D/cerros/tabla.json" $H/datos/cerros.json
  cp "$D/avenida/indice.json" "$D/objetos.json"
else
  cp $H/datos/objetos.json "$D/objetos.json"
fi
for parte in avenida cerros; do
  modo=todo; [ $parte = cerros ] && modo=cerros
  node $H/corte.mjs "$D/corte" $modo
  python3 $H/ronda.py quita "$D/vias.json" "$D/corte" $H/datos/$parte.json
  node $H/corte.mjs "$D/corte" $modo
  python3 $H/ronda.py pone "$D/vias.json" "$D/corte" $H/datos/$parte.json "$D/objetos.json"
done
python3 $H/dorso.py "$D/vias.json" arregla
python3 $H/huecos.py "$D/vias.json" arregla
python3 $H/dorso.py "$D/vias.json" arregla cerros
echo '--- revision'
python3 $H/dorso.py "$D/vias.json"
python3 $H/huecos.py "$D/vias.json"
python3 $H/dorso.py "$D/vias.json" cerros
node $H/perfil.mjs
