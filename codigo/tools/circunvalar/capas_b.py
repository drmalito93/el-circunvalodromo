"""Agrega o cambia dibujos en las hojas de texturas de la avenida."""
import json
import re

import numpy as np
from PIL import Image

from bordes import JS, PISTA
from mundo import hojas

LADO, POR = dict(a=1024, b=512), dict(a=16, b=64)


def pon(hoja, dibujos):
    """dibujos: nombre -> arreglo RGB. Un nombre nuevo queda al final de la hoja; uno que ya existe cambia de dibujo."""
    R, L, n = hojas(), LADO[hoja], POR[hoja]
    fila = int(n ** .5)
    R[hoja] += [x for x in dibujos if x not in R[hoja]]
    assert len(R[hoja]) <= dict(a=48, b=128)[hoja]   # desde ahi siguen las capas de los cerros
    for p in sorted({R[hoja].index(x) // n for x in dibujos}):
        ruta = PISTA / f'{hoja}{p}.webp'
        vieja = Image.open(ruta).convert('RGB')
        filas = max(vieja.height // L, -(-(min(len(R[hoja]), (p + 1) * n) - p * n) // fila))
        grande = Image.new('RGB', (fila * L, filas * L))
        grande.paste(vieja, (0, 0))
        for x, im in dibujos.items():
            i = R[hoja].index(x)
            if i // n == p:
                im = Image.fromarray(np.clip(im, 0, 255).astype('u1')).resize((L, L), Image.LANCZOS)
                grande.paste(im, (i % n % fila * L, i % n // fila * L))
        grande.save(ruta, quality=90, method=5)
    texto = JS.read_text('utf8')
    JS.write_text(re.sub(r'export const sheets=\{.*\}\n', lambda _: 'export const sheets=' + json.dumps(R, separators=(',', ':')) + '\n', texto), 'utf8')
