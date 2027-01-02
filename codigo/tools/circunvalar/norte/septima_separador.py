"""La Septima: muro bajo del separador junto a la calle 170 y el costado del cerro entre las calles 116 y 119.

Uso, desde codigo/, una sola vez, despues de septima_paraderos.py y antes de dorso.py:
  python3 tools/circunvalar/norte/septima_separador.py vias.json && python3 tools/circunvalar/dorso.py vias.json septima arregla
Las tablas se llenaron a ojo con fotos de Mapillary cada 30 o 40 m. Alturas y distancias son aproximadas. Los grafitis son dibujos propios.
"""
import collections
import pathlib
import sys

import numpy as np
from scipy.spatial import cKDTree

AQUI = pathlib.Path(__file__).resolve().parent
sys.path[:0] = [str(AQUI), str(AQUI.parent)]
import patios  # noqa: E402
import ronda  # noqa: E402
import septima_muros as muros  # noqa: E402
from bordes import Piezas, guarda, lee, suave  # noqa: E402
from mundo import une  # noqa: E402

UP = np.array([0, 1., 0])
# via, de, a, alto sobre la calzada: muro a la izquierda, con la grama del separador al ras de su borde
SEPARADOR = [('SET', 858, 1064, .95)]
# via, puntos (metro, distancia al eje, alto), textura, fila del dibujo
PAREDES = [('SEN', [(7336, 10.6, 2.3), (7384, 10.6, 2.5)], 'graf_muro', 1), ('SEN', [(7430, 10.8, 2.4), (7480, 10.9, 2.5)], 'graf_otro', 0),
           ('SEN', [(7480, 10.9, 2.5), (7534, 10.4, 2.3)], 'graf_muro', 2)]
# via, de, a, distancia al eje: cerca de alambre en postes
CERCA = ('SEN', 7385, 7429, 10.7)
# via, de, a, distancia al eje, cada cuanto, alto, clases de arboles.bin
MATAS = [('SEN', 7340, 7532, 12.1, 4.2, 2.9, (96, 98, 99, 101)), ('SEN', 7344, 7530, 17, 15, 9, (64, 65, 70)), ('SEN', 7396, 7530, 7.3, 34, 8, (65, 70))]


def separador(Z, V, de, a, alto):
    s = np.arange(de, a + .1, 2.)
    fin = np.clip(np.minimum(s - de, a - s) / 14, 0, 1)
    b = V.b(s, -1)
    y = np.interp(s, V.s, V.y)
    en = lambda q: V.suelo(s, -q)
    pie, _ = en(b + .32)
    pie[:, 1] = y
    n = (np.stack(V.en(s, -b), -1) - pie) * [1, 0, 1]
    n /= np.linalg.norm(n, axis=1)[:, None]
    borde = pie + UP * (.12 + (alto - .12) * fin)[:, None]
    atras = borde - n * .24
    for g, c in ((1, pie), (-1, atras)):   # cara a la via y cara a la grama
        Z.cinta((c if g > 0 else c * [1, 0, 1] + UP * y[:, None]) - UP * .3, borde if g > 0 else atras, s * g / 4, (borde[:, 1] - y + .3) / 4, 0, n * g, 'concreto_muro', 'medio')
    Z.cinta(borde, atras, s / 4, 0, .06, UP, 'concreto', 'medio')
    # la grama baja hasta el sardinel de la otra calzada
    ancho = np.full(len(s), .8)
    for q in np.arange(.8, 6, .25):
        P, nombre = en(b + .56 + q)
        k = (ancho >= q - .26) & ~np.char.startswith(nombre.astype(str), 'asfalto') & np.isfinite(P[:, 1])
        ancho[k] = q
    ancho = np.minimum(suave(ancho, 3), ancho) - .25
    antes, u0 = atras - UP * .04, 0
    for t in (.4, .75, 1):
        P, _ = en(b + .56 + ancho * t)
        P[:, 1] = np.where(np.isfinite(P[:, 1]), P[:, 1], y + .2)
        sube = {.4: .9, .75: .5, 1: 0}[t]
        P[:, 1] = np.maximum(P[:, 1] + (.03 if t < 1 else -.04), P[:, 1] * (1 - sube) + (atras[:, 1] - .04) * sube)
        m = np.cross(np.gradient(P, axis=0), P - antes)
        m *= np.sign(m[:, 1:2])
        m /= np.linalg.norm(m, axis=1)[:, None]
        Z.cinta(antes, P, s / 4, u0, u0 + .25, m, 'pasto', 'medio')
        antes, u0 = P, u0 + .25
    Z.choque(borde[fin > .25], .1, 0)
    return borde


def principal(vias):
    cuenta, A = collections.Counter(), type('A', (), {'cerros': True})
    ejes = {v: muros.Eje(vias, v) for v in ('SEN', 'SET')}
    Z, lineas = Piezas(ejes['SEN'].R), []
    for via, de, a, alto in SEPARADOR:
        separador(Z, ejes[via], de, a, alto)
        cuenta['metros de separador'] += a - de
    for via, puntos, textura, fila in PAREDES:
        V, (d, q, h) = ejes[via], np.array(puntos).T
        s = np.arange(d[0], d[-1] + .1, 2.)
        P, n, ok = V.linea(s, np.interp(s, d, q))
        for i in patios.seguidos(ok, 3):
            muros.pared(Z, P[i], n[i], s[i], np.interp(s, d, h)[i], textura, fila)
            lineas.append(P[i])
            cuenta['metros de muro'] += round(np.ptp(s[i]))
    via, de, a, q = CERCA
    s = np.arange(de, a + .1, 2.75)
    P, n, _ = ejes[via].linea(s, np.full(len(s), float(q)))
    t = np.gradient(P, axis=0)[:, [0, 2]]
    for p, d in zip(P, t):
        Z.caja(p[[0, 2]], d / np.hypot(*d), .1, .1, p[1] - .3, p[1] + 1.5, 'corteza', 'cerca')
    for y in (.45, .9, 1.35):
        Z.cinta(P + UP * y, P + UP * (y + .02), s, 0, .02, n, 'pal_ext', 'cerca')
        Z.cinta(P + UP * y, P + UP * (y + .02), -s, 0, .02, -n, 'pal_ext', 'cerca')
    Z.choque(P, 1.5, 0)
    azar, nuevos = np.random.default_rng(116), []
    G = ronda.lee_tabla(A, 'arboles.bin', 6)
    k = cKDTree(np.vstack(lineas)[:, [0, 2]]).query(G[:, :2] / 10)[0] < 1.2
    G[k, 3] = 0   # alto cero: el juego no lo siembra
    for via, de, a, q, cada, alto, clases in MATAS:
        s = np.arange(de, a, cada)
        s = s + azar.uniform(-.3, .3, len(s)) * cada
        P, _, ok = ejes[via].linea(s, q + azar.uniform(-.6, .6, len(s)))
        for p in P[ok]:
            h = alto * azar.uniform(.75, 1.25)
            nuevos.append([p[0] * 10, p[2] * 10, (p[1] - 2000) * 20, h * 20, h * azar.uniform(.8, 1.1) * 20, azar.choice(clases)])
    N = np.array(nuevos)
    viejo = G[G[:, 3] > 0]
    N = N[(cKDTree(viejo[:, :2] / 10).query(N[:, :2] / 10)[0] > 2.5) | (N[:, 3] < 80)]
    cuenta['arboles'] = len(N)
    ronda.deja(A, 'arboles.bin', np.vstack([G, np.round(N).astype(int)]), np.ones(len(G) + len(N), bool))
    nuevas = collections.defaultdict(list)
    for m in [m for L in Z.mallas().values() for m in L]:
        c = (m['p'].min(0) + m['p'].max(0)) / 2
        nuevas['z-%d_%d' % (np.floor(c[0] / 1024), np.floor(c[2] / 1024))].append(m)
        cuenta['triangulos'] += len(m['f'])
    for n in sorted(nuevas):
        f = patios.CERROS / (n + '.bin')
        guarda(f, une(lee(f), nuevas[n]))
    q = np.array(Z.choques, float).reshape(-1, 8)
    q[:, 4:6] -= 2000
    q[:, :6] = np.round(q[:, :6] * 100)
    T = np.vstack([ronda.lee_tabla(A, 'choques.bin', 8), q.astype(int)])
    ronda.deja(A, 'choques.bin', T, np.ones(len(T), bool))
    print(dict(cuenta))


if __name__ == '__main__':
    principal(sys.argv[1])
