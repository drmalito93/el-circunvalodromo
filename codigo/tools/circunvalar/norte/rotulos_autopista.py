"""Agrega a cerros/rotulos.webp las señales de la Autopista Norte que faltaban: 80, 70 y via lateral derecha (celdas 43 a 45, que estaban libres).

Uso, desde codigo/, una vez; filo.py rehace la hoja sin ellas:   python3 tools/circunvalar/norte/rotulos_autopista.py BarlowCondensed-Bold.ttf
"""
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

HOJA = Path(__file__).resolve().parents[3] / 'public/circunvalar/cerros/rotulos.webp'
L = 2048 / 7
im = Image.open(HOJA).convert('RGBA')
celda = lambda k: (round(k % 7 * L), round(k // 7 * L))


def copia(de, a):
    x, y = celda(de)
    c = im.crop((x, y, x + round(L), y + round(L)))
    im.paste(c, celda(a))
    return celda(a)


fuente = ImageFont.truetype(sys.argv[1], 132)
for k, t in ((43, '80'), (44, '70')):   # el circulo del 60 con otro numero
    x, y = copia(4, k)
    d = ImageDraw.Draw(im)
    d.rectangle((x + 66, y + 78, x + 228, y + 192), fill=im.getpixel((x + 146, y + 70)))
    d.text((x + L / 2, y + 136), t, (20, 20, 20, 255), fuente, anchor='mm')
x, y = copia(38, 45)   # el rombo de la que entra por la derecha: recta con ramal a escuadra
d = ImageDraw.Draw(im)
d.polygon([(x + L / 2, y + 30), (x + 262, y + L / 2), (x + L / 2, y + 262), (x + 30, y + L / 2)], fill=im.getpixel((x + 80, y + 146)))
d.rectangle((x + 132, y + 82, x + 156, y + 212), fill=(20, 20, 20, 255))
d.rectangle((x + 156, y + 138, x + 206, y + 160), fill=(20, 20, 20, 255))
im.save(HOJA, quality=90, method=5, exact=True)
