"""Andenes y patios de concreto viejo, como los de las fotos: losas vaciadas en sitio, manchadas, con grietas y pasto en las juntas.

Uso, desde codigo/ y una sola vez:
  python3 tools/circunvalar/andenes.py vias.json corte fotos
`fotos` es una carpeta con concrete_floor_02, dirty_concrete, cracked_concrete y concrete_floor_damaged_01 (_diff_1k.jpg, Poly Haven, CC0).
Repinta las capas 'anden' y 'patio' de la hoja a, y 'concreto' (sardineles y postes) de la b. En la avenida las losas siguen la calzada, y el dibujo se repite cada 4 m en vez de cada 2.
"""
import pathlib
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy.ndimage import gaussian_filter

import ronda
from bordes import PISTA, guarda, lee
from mundo import archivos, hojas
from separador import recorte

T = 1024
azar = np.random.default_rng(12)


def nubes(paso):
    """Manchas suaves que casan en los bordes, de -1 a 1."""
    m = gaussian_filter(azar.normal(size=(T, T)), T / paso, mode='wrap')
    return m / np.abs(m).max()


def foto(carpeta, nombre, veces, giro=0):
    """La textura repetida `veces` y pasada a relieve de luz: 1 es su tono medio."""
    a = np.asarray(Image.open(pathlib.Path(carpeta) / f'{nombre}_diff_1k.jpg').convert('RGB').resize((T // veces, T // veces), Image.LANCZOS), float)
    a = np.tile(np.rot90(a, giro), (veces, veces, 1))
    return a / a.mean((0, 1))


def losas(carpeta, lado, tono, pasto, rotas, sucio):
    """Losas cuadradas de `lado` pixeles."""
    base = foto(carpeta, 'concrete_floor_02', 2) ** .42 * foto(carpeta, 'dirty_concrete', 1, 1) ** .5 * foto(carpeta, 'concrete_floor_damaged_01', 1) ** (.35 * sucio)
    gris = base.mean(2, keepdims=True)
    a = (gris + (base - gris) * .5) * tono
    n = T // lado
    for i in range(n):
        for j in range(n):
            a[i * lado:(i + 1) * lado, j * lado:(j + 1) * lado] *= azar.uniform(.9, 1.08) * (1 + azar.uniform(-.012, .012, 3))
    g = foto(carpeta, 'cracked_concrete', 2 if lado < 400 else 1).mean(2)
    for i, j in rotas:
        w = np.zeros((T, T))
        w[i * lado:(i + 1) * lado, j * lado:(j + 1) * lado] = 1
        a *= 1 - w[..., None] * .8 * np.clip(.93 - g, 0, .7)[..., None]
    a *= 1 + .13 * nubes(9)[..., None] + .07 * nubes(30)[..., None]
    # Tierra que se junta en las partes bajas
    tierra = np.clip(nubes(7) * 1.6 - .25, 0, 1)[..., None] * .28 * sucio
    a = a * (1 - tierra) + np.array([168, 147, 118]) * gris * tierra
    # Juntas: la raya oscura, su borde gastado y el pasto que nace en ellas
    m = Image.new('L', (T, T))
    d = ImageDraw.Draw(m)
    for k in range(n):
        for u in range(0, T, 32):
            t = [k * lado + azar.integers(-1, 2) for _ in range(2)]
            for p in ((u, t[0], u + 32, t[1]), (t[0], u, t[1], u + 32)):
                d.line(p, 255, 5)
    m = np.asarray(m.filter(ImageFilter.GaussianBlur(1.1)), float) / 255
    a *= 1 - .36 * m[..., None]
    a *= 1 - .1 * np.clip(gaussian_filter(m, 7, mode='wrap') * 2.4, 0, 1)[..., None]
    cerca = np.clip(gaussian_filter(m, 6, mode='wrap') * 3.2, 0, 1)
    mata = (cerca * np.clip(nubes(16) * 2 + pasto, 0, 1) + gaussian_filter(azar.normal(size=(T, T)), 1.4, mode='wrap') * 1.1 > .62)
    mata = gaussian_filter(mata.astype(float), .7, mode='wrap')[..., None]
    hoja = np.array([84, 98, 52]) * (1 + .5 * gaussian_filter(azar.normal(size=(T, T)), 1.2, mode='wrap'))[..., None]
    return a * (1 - mata) + hoja * mata


def por_la_via(A, m, k):
    """Las losas del anden a escuadra con la calzada. Un punto que comparten dos calzadas se repite."""
    P, uv = m['p'], np.where((m['l'] == k)[:, None], m['uv'] / 2, m['uv'])
    es = np.flatnonzero(m['l'][m['f'][:, 0]] == k)
    F = m['f'][es]
    c = P[F].mean(1)
    lejos, su = np.full(len(es), 14.), np.zeros(len(es), int)
    for j, w in enumerate('SN'):
        d = A.V[w].arbol.query(c[:, [0, 2]])[0]
        su[d < lejos], lejos = j + 1, np.minimum(d, lejos)
    for j, w in enumerate('SN'):
        s, q, _ = A.V[w].lugar(P[:, 0], P[:, 2])
        su[(su == j + 1) & np.isnan(s[F]).any(1)] = 0
    for j, w in enumerate('SN'):
        f = F[su == j + 1]
        if not len(f):
            continue
        s, q, _ = A.V[w].lugar(P[:, 0], P[:, 2])
        i, vuelta = np.unique(f, return_inverse=True)
        n = len(m['p'])
        nueva = np.c_[s[i], q[i]] / 4
        for x, y in (('p', P[i]), ('n', m['n'][i]), ('l', m['l'][i])):
            m[x] = np.concatenate([m[x], y])
        uv = np.vstack([uv, nueva - np.floor(nueva.min(0))])
        m['f'][es[su == j + 1]] = n + vuelta.reshape(-1, 3)
    m['uv'] = uv
    return int((su > 0).sum()), len(es)


def principal(vias, corte, fotos):
    A = ronda.Avenida(vias, corte, pathlib.Path(__file__).parent / 'datos/avenida.json')
    R, paginas = hojas()['a'], {}
    recorte(paginas, R.index('anden'), losas(fotos, 512, np.array([208, 192, 167]), .15, [(0, 1)], .8))
    recorte(paginas, R.index('patio'), losas(fotos, 512, np.array([184, 172, 152]), .15, [(1, 0)], 1))
    for hoja, im in paginas.items():
        im.save(PISTA / f'a{hoja}.webp', quality=88, method=5)
    # El sardinel y los postes: el mismo concreto, claro y tibio
    i, lado = hojas()['b'].index('concreto'), 512
    im = Image.open(PISTA / 'b0.webp').convert('RGB')
    a = (foto(fotos, 'dirty_concrete', 2) ** .3 * foto(fotos, 'concrete_floor_02', 2) ** .3)[:lado, :lado] * np.array([196, 184, 162])
    im.paste(Image.fromarray(np.clip(a, 0, 255).astype('u1')), (i % 8 * lado, i // 8 * lado))
    im.save(PISTA / 'b0.webp', quality=88, method=5)
    k, cuenta = R.index('anden'), np.zeros(2, int)
    for ruta in archivos():
        mallas, toca = lee(ruta), False
        for m in mallas:
            if m['k'] == 'a' and m['t'] == 'suelo' and (m['l'] == k).any():
                m['f'] = m['f'].copy()
                cuenta += por_la_via(A, m, k)
                toca = True
        if toca:
            guarda(ruta, mallas)
    print({'caras de anden a escuadra con la via': int(cuenta[0]), 'de': int(cuenta[1]), 'hojas': sorted(paginas)})


if __name__ == '__main__':
    principal(*sys.argv[1:4])
