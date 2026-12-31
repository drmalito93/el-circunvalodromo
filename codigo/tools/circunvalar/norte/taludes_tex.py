"""Dibuja cuatro superficies en los espacios libres de las hojas de cerros/: tela verde de control de erosion, concreto lanzado con sus platinas, el anden de La Calera (b2) y su cantera (a3).

Uso, desde codigo/: python3 tools/circunvalar/norte/taludes_tex.py     (se puede repetir; anota las capas en src/circunvalar/cerros.js)
Son dibujos propios, hechos de ruido, de 4 x 4 m, que se repiten sin costura.
"""
import json
import pathlib
import re
import sys

import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))
from bordes import JS  # noqa: E402
from mundo import CERROS  # noqa: E402

L = 512


def ruido(g, sy, sx):
    a = gaussian_filter(g.standard_normal((L, L)), (sy, sx), mode='wrap')
    return a / a.std()


def tela(g):
    pliegue = ruido(g, 60, 5) * .6 + ruido(g, 30, 14) * .7
    luz = np.gradient(gaussian_filter(pliegue, 2, mode='wrap'), axis=1)
    luz = luz / luz.std()
    y, x = np.mgrid[:L, :L]
    trama = ((x // 2 + y // 2) % 2) * .06 + g.standard_normal((L, L)) * .05
    c = np.array([70, 106, 84]) * (1 + .05 * luz + .09 * ruido(g, 40, 40) + trama)[..., None]
    sucio = np.clip(ruido(g, 26, 18) - .7, 0, 1)[..., None] * .55
    c = c * (1 - sucio) + np.array([92, 96, 62]) * (1 + .2 * ruido(g, 1.5, 1.5))[..., None] * sucio
    c[np.abs((x + 6 * np.sin(y * 2 * np.pi / L * 3)) % 256 - 128) < 1.5] *= .72   # costuras
    return platinas(c, [(80, 60), (330, 190), (90, 320), (335, 450)], 6)


def lanzado(g):
    c = np.array([118, 115, 107]) * (1 + .07 * ruido(g, 50, 50) + .07 * ruido(g, 9, 9) + .05 * ruido(g, 1.2, 1.2))[..., None]
    chorro = np.clip(ruido(g, 70, 4) - .8, 0, 1.4)[..., None] * .3
    c = c * (1 - chorro) + np.array([58, 54, 46]) * chorro
    return platinas(c, [(100, 90), (356, 90), (228, 346), (484, 346)], 9)


def anden(g):
    """Adoquin gris con pano de tableta roja enmarcado en amarillo."""
    y, x = np.mgrid[:L, :L]
    def piezas(n, tono, ancho, junta):
        t = L // n
        f = (y // t) % n
        cx = (x + (f % 2) * t // 2) % L
        k = g.uniform(-1, 1, (n, n))[f, (cx // t) % n]
        j = ((cx % t) < junta) | ((y % t) < junta)
        return np.array(tono) * (1 + ancho * k)[..., None] * np.where(j, .62, 1.)[..., None]
    c = piezas(32, [132, 126, 113], .14, 2)
    rojo, borde = piezas(16, [150, 104, 94], .10, 1), piezas(16, [172, 150, 98], .07, 1)
    marco = (x > 96) & (x < 416) & (y > 64) & (y < 448)
    dentro = (x > 128) & (x < 384) & (y > 96) & (y < 416)
    c = np.where(marco[..., None], borde, c)
    c = np.where(dentro[..., None], rojo, c)
    mugre = np.clip(ruido(g, 30, 30) * .5 + ruido(g, 8, 8) * .3, -1, 1)
    return c * (1 + .10 * mugre + .04 * g.standard_normal((L, L)))[..., None]


def cantera(g):
    """Arenisca ocre de cantera: columnas partidas de arriba abajo, chorros oscuros y repisas con hierba."""
    m = 2 * L
    def r(sy, sx):
        a = gaussian_filter(g.standard_normal((m, m)), (sy, sx), mode='wrap')
        return a / a.std()
    columna, grano = r(120, 9) * .6 + r(40, 14) * .5 + r(14, 5) * .35, r(2, 1.5)
    luz = np.gradient(columna, axis=1) * 6
    c = np.array([176, 140, 98]) * (1 + .16 * np.clip(luz, -2, 2) + .10 * r(60, 60) + .07 * grano)[..., None]
    gris = np.clip(r(90, 30) * .5 + .2, 0, 1)[..., None] * .55
    c = c * (1 - gris) + np.array([138, 126, 108]) * (1 + .1 * grano)[..., None] * gris
    chorro = np.clip(r(130, 7) - .9, 0, 1)[..., None] * .5
    c = c * (1 - chorro) + np.array([74, 62, 48]) * chorro
    grieta = np.abs(r(70, 10)) < .035
    c[grieta] *= .6
    hierba = np.clip(r(9, 34) - 1.5, 0, 1)[..., None] * .9
    return c * (1 - hierba) + np.array([82, 92, 48]) * (1 + .25 * grano)[..., None] * hierba


def platinas(c, sitios, r):
    for x, y in sitios:
        c[y + r:y + r + 26, x - 2:x + 3] *= .72   # escurre oxido
        c[y - r:y + r + 2, x - r:x + r + 2] *= .5
        c[y - r:y + r, x - r:x + r] = np.array([196, 196, 190])
        c[y - 2:y + 3, x - 2:x + 3] = 70
    return c


if __name__ == '__main__':
    texto = JS.with_name('cerros.js').read_text('utf8')
    capas = json.loads(re.search(r'export const layers=(\{.*\})\n', texto)[1])
    hoja = Image.open(CERROS / 'b2.webp').convert('RGB')
    for i, (nombre, dibuja) in enumerate((('tela_verde', tela), ('concreto_lanzado', lanzado), ('anden_calera', anden))):
        if nombre not in capas['b']['names']:
            capas['b']['names'].append(nombre)
        k = capas['b']['names'].index(nombre)
        assert k < 8
        hoja.paste(Image.fromarray(np.clip(dibuja(np.random.default_rng(31 + i)), 0, 255).astype('u1')), (k * L, 0))
    hoja.save(CERROS / 'b2.webp', quality=88, method=6)
    if 'cantera' not in capas['a']['names']:
        capas['a']['names'].append('cantera')
    k = capas['a']['names'].index('cantera')
    assert k < 16
    hoja = Image.open(CERROS / 'a3.webp').convert('RGB')
    hoja.paste(Image.fromarray(np.clip(cantera(np.random.default_rng(41)), 0, 255).astype('u1')), (k % 4 * 2 * L, k // 4 * 2 * L))
    hoja.save(CERROS / 'a3.webp', quality=86, method=4)
    JS.with_name('cerros.js').write_text(re.sub(r'(export const layers=)\{.*\}\n', lambda m: m[1] + json.dumps(capas, separators=(',', ':')) + '\n', texto), 'utf8')
