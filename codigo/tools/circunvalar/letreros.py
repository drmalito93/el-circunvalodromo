"""Letreros de los lugares que pidio Juan por su nombre en la via a La Calera. Solo el nombre, con letra y colores nuestros: ningun logotipo copiado.

Uso, desde codigo/, se puede repetir:  python3 tools/circunvalar/letreros.py
Dibuja veinte casillas (dos por fila, diez filas) en la capa `letreros` de cerros/b2.webp. `NOMBRES` da el numero de cada una.
"""
import json
import re

import numpy as np
from PIL import Image, ImageDraw, ImageFont

from bordes import JS
from mundo import CERROS

F = '/usr/share/fonts/truetype/'
SERIF, NEGRA, FINA = F + 'dejavu/DejaVuSerif-Bold.ttf', F + 'dejavu/DejaVuSans-Bold.ttf', F + 'dejavu/DejaVuSans.ttf'
# nombre, fondo, letra, tipo
NOMBRES = [('TRAMONTI', (58, 36, 24), (232, 206, 150), SERIF), ('LA PALOMA', (44, 30, 24), (236, 226, 204), SERIF), ('SABOTAGGE', (150, 24, 26), (246, 226, 120), NEGRA),
           ('KAOMA', (46, 104, 70), (232, 240, 226), NEGRA), ('CASA BRAVA', (120, 26, 24), (244, 234, 214), SERIF), ('CASA EMILIANO', (232, 224, 204), (96, 24, 26), SERIF),
           ('ARBORETTO', (28, 62, 122), (240, 242, 244), FINA), ('EL TAMBOR', (92, 56, 30), (244, 214, 130), NEGRA), ('LA CUMBRE', (34, 70, 42), (240, 236, 214), SERIF),
           ('LA CALERA', (30, 82, 96), (244, 244, 238), NEGRA), ('BELISARIO', (30, 28, 28), (222, 178, 92), SERIF), ('PIENO', (188, 52, 34), (250, 240, 222), NEGRA),
           ('RECOVERY CABIN', (38, 48, 56), (178, 224, 226), FINA), ('CARULLA', (40, 112, 58), (250, 250, 246), FINA), ('D1', (206, 30, 38), (252, 250, 250), NEGRA),
           ('CALERA GARDENS', (62, 44, 34), (224, 230, 208), FINA), ('CALERA HILLS', (128, 66, 44), (246, 238, 222), FINA), ('DISLICORES', (24, 34, 74), (240, 240, 240), NEGRA),
           ('C.C. LA CALERA', (222, 220, 212), (40, 70, 60), NEGRA), ('ALTO DE PATIOS', (44, 48, 54), (238, 238, 234), FINA)]
CUAL = {n: i for i, (n, *_) in enumerate(NOMBRES)}


def casilla(i):
    """u y v de una casilla: izquierda, derecha, abajo, arriba."""
    u, v = i % 2 / 2, i // 2 / 10
    return u + .003, u + .497, v + .097, v + .003


def dibuja():
    ruta = JS.with_name('cerros.js')
    texto = ruta.read_text('utf8')
    capas = json.loads(re.search(r'export const layers=(\{.*\})\n', texto)[1])
    if 'letreros' not in capas['b']['names']:
        capas['b']['names'].append('letreros')
    k, L, e = capas['b']['names'].index('letreros'), 512, 4
    assert k < 16
    grande = Image.new('RGB', (L * e, L * e))
    for i, (letras, fondo, tinta, tipo) in enumerate(NOMBRES):
        x0, x1, y1, y0 = [round(v * L * e / (2 if j < 2 else 10)) for j, v in enumerate((i % 2, i % 2 + 1, i // 2 + 1, i // 2))]
        d = ImageDraw.Draw(grande)
        d.rectangle([x0, y0, x1, y1], fondo)
        t = 150
        while d.textlength(letras, ImageFont.truetype(tipo, t)) > (x1 - x0) * .86:
            t -= 2
        d.text(((x0 + x1) / 2, (y0 + y1) / 2), letras, tinta, ImageFont.truetype(tipo, t), 'mm')
    c = np.asarray(grande.resize((L, L), Image.LANCZOS), float)
    c *= 1 + .03 * np.random.default_rng(3).standard_normal((L, L, 1))
    hoja = Image.open(CERROS / 'b2.webp').convert('RGB')
    hoja.paste(Image.fromarray(np.clip(c, 0, 255).astype('u1')), (k % 8 * L, k // 8 * L))
    hoja.save(CERROS / 'b2.webp', quality=92, method=6)
    ruta.write_text(re.sub(r'(export const layers=)\{.*\}\n', lambda m: m[1] + json.dumps(capas, separators=(',', ':')) + '\n', texto), 'utf8')


if __name__ == '__main__':
    dibuja()
