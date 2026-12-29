"""Sierras del Este: ladrillo mas claro, ventanas a lo ancho, franjas de panete claro y el canto blanco de cada balcon.

Uso, desde codigo/: python3 tools/circunvalar/sierras.py
Medido en las fotos de la avenida. Correr una sola vez: engrosa las losas de los balcones.
"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

import fachadas_tex as ft
from bordes import PISTA, guarda, lee
from capas_b import pon
from mundo import hojas

LADRILLO = 170, 109, 83
ZONA = (-792, -728, 1712, 1858)   # x y z de las cuatro torres
BAJA = .16                         # lo que crece hacia abajo el canto de la losa


def muro(px, metros=3.):
    """Ladrillo de una foto CC0, tenido del color de las torres. Casa por los cuatro lados."""
    f = ft.mosaico('red_brick', 1.5, 12., .08)
    n = int(ft.S * metros / ft.ANCHO)
    f = f[:n, :n]
    gris = f.mean(2, keepdims=True)
    f = (gris + .45 * (f - gris)) ** .8 * np.array(LADRILLO, float)
    return np.asarray(Image.fromarray(f.clip(0, 255).astype('u1')).resize((px, px), Image.LANCZOS)).astype(float)


def panete(px, color, semilla):
    g = np.random.default_rng(semilla)
    n = ft.nube(g, 5)[:px, :px]
    x = ft.nube(g, 40, 2)[:px, :px]
    return np.array(color, float) * (1 + .025 * n + .03 * np.minimum(x, 0))[:, :, None]


def fachada():
    """Un piso (2,8 m). Izquierda, balcon; derecha, ventana corrida entre franjas claras."""
    L = 1024
    im = Image.fromarray(np.tile(muro(512), (2, 2, 1)).clip(0, 255).astype('u1'))
    blanco = Image.fromarray(panete(L, (196, 196, 190), 4).clip(0, 255).astype('u1'))
    d = ImageDraw.Draw(im)
    g = np.random.default_rng(12)

    def vidrio(x0, y0, x1, y1, hojas_, cortina):
        d.rectangle([x0 - 7, y0 - 7, x1 + 7, y1 + 7], fill=(46, 44, 42))
        w = (x1 - x0) / hojas_
        for i in range(hojas_):
            a, b = x0 + i * w + 4, x0 + (i + 1) * w - 4
            for y in range(int(y0), int(y1)):   # reflejo del cielo, mas claro arriba
                t = (y - y0) / (y1 - y0)
                d.line([(a, y), (b, y)], fill=tuple(int(c * (1.12 - .45 * t)) for c in (92, 106, 118)))
            if i in cortina:
                tela = np.array((206, 203, 192))
                for x in range(int(a) + 3, int(b) - 2):
                    d.line([(x, y0 + 10), (x, y1 - 2)], fill=tuple((tela * (.9 + .1 * np.sin(x / 4.) + g.normal(0, .01))).astype(int)))

    # Balcon: hueco en sombra, puertas y la losa blanca abajo y arriba.
    d.rectangle([92, 40, 438, 960], fill=(58, 52, 48))
    vidrio(108, 130, 422, 940, 4, {1, 3})
    d.rectangle([92, 40, 438, 118], fill=(74, 66, 60))
    for y0, y1 in ((0, 52), (944, 1024)):
        im.paste(blanco.crop((0, 0, 370, y1 - y0)), (80, y0))
    d.rectangle([80, 52, 450, 64], fill=(40, 36, 34))
    # Ventana corrida con antepecho claro, y la franja clara de arriba abajo.
    vidrio(574, 300, 868, 640, 3, {0, 2})
    im.paste(blanco.crop((0, 100, 330, 134)), (556, 652))
    d.rectangle([556, 686, 886, 694], fill=(120, 82, 62))
    im.paste(blanco.crop((400, 0, 476, L)), (912, 0))
    d.line([(910, 0), (910, L)], fill=(108, 74, 56), width=4)
    d.line([(989, 0), (989, L)], fill=(108, 74, 56), width=4)
    return np.asarray(im.filter(ImageFilter.GaussianBlur(.7))).astype(float)


def pinta():
    pon('a', dict(i_sierras=fachada()))
    pon('b', dict(i_sierral=muro(512), i_sierrab=panete(512, (226, 224, 217), 9)))


def principal():
    pinta()
    R, total = hojas()['b'], 0
    de, a = R.index('panete'), R.index('i_sierrab')
    for ruta in sorted(PISTA.glob('z*.bin')):
        M, toco = lee(ruta), 0
        for m in M:
            if m['k'] != 'b' or m['t'] != 'medio' or m['r']:
                continue
            p, x0, x1, z0, z1 = m['p'], *ZONA
            en = (m['l'] == de) & (p[:, 0] > x0) & (p[:, 0] < x1) & (p[:, 2] > z0) & (p[:, 2] < z1)
            if not en.any():
                continue
            m['l'] = np.where(en, a, m['l']).astype(m['l'].dtype)
            f = m['f'][en[m['f'][:, 0]]]
            y = p[f][:, :, 1]
            bajo = y < y.max(1, keepdims=True) - .1   # el lado de abajo de cada canto
            v = set(f[bajo])
            n = m['n'][:, 1]
            v |= set(np.flatnonzero(en & (n < -100)))   # y la cara de abajo
            m['p'] = p.copy()
            m['p'][list(v), 1] -= BAJA
            toco += len(f)
        if toco:
            guarda(ruta, M)
            total += toco
    print('triangulos de losa en blanco', total)


if __name__ == '__main__':
    principal()
