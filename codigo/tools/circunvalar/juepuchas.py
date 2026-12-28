"""Prepara las canciones de De Juepuchas para la música del juego.

Uso: juepuchas.py carpeta_con_las_canciones (MP3 o FLAC)
Los archivos salen de la descarga oficial del álbum en Bandcamp (CC BY-NC-SA 4.0). Cada canción
queda en public/musica, en MP3 de 160 kbps, completa salvo las de `inicio`. Escribe además la lista para
src/circunvalar/tracks.js: `gain` iguala al reproducir el volumen con el de los temas propios
(-16 LUFS), sin tocar el audio.
"""
import json, re, subprocess, sys, unicodedata
from pathlib import Path

salida = Path(__file__).resolve().parents[2] / 'public/musica'
# Selección de Juan, por número de pista.
carrera = {2, 3, 4, 5, 6, 7, 9, 11, 15, 16}
menus = {10, 14}
# Segundo en que empieza una canción recortada. Un recorte se avisa en los créditos.
inicio = {14: 81.2}


def leer(archivo):
    datos = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-show_format', '-of', 'json', archivo],
                                      check=True, capture_output=True, text=True).stdout)['format']
    etiquetas = {k.lower(): v for k, v in datos['tags'].items()}
    return int(etiquetas['track'].split('/')[0]), etiquetas['title']


canciones = sorted((*leer(f), f) for f in Path(sys.argv[1]).iterdir()
                   if f.suffix in ('.mp3', '.flac'))
for numero, titulo, archivo in canciones:
    if numero not in carrera | menus:
        continue
    llano = unicodedata.normalize('NFD', titulo.lower()).encode('ascii', 'ignore').decode()
    nombre = f"juepuchas_{numero:02}_{re.sub('[^a-z0-9]+', '_', llano).strip('_')}.mp3"
    desde = inicio.get(numero, 0)
    filtro = f'atrim=start={desde},asetpts=PTS-STARTPTS,afade=d=0.03,ebur128' if desde else 'ebur128'
    uso = 'menu' if numero in menus else 'race'
    medida = subprocess.run(['ffmpeg', '-hide_banner', '-y', '-i', archivo, '-map', '0:a', '-map_metadata', '0',
                             '-metadata', 'comment=CC BY-NC-SA 4.0 https://dejuepuchas.bandcamp.com',
                             '-af', filtro, '-c:a', 'libmp3lame', '-b:a', '160k', salida / nombre],
                            check=True, capture_output=True, text=True).stderr
    volumen = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', medida)[-1])
    gain = min(1, 10 ** ((-16 - volumen) / 20))
    print(f"  {{title:{json.dumps(titulo, ensure_ascii=False)},artist,mood:'{uso}',gain:{gain:.2f},file:'/musica/{nombre}'}},")
