"""Muros de La Septima que el mapa no tenia o tenia de otro material: piedra, grafitis, terracota y bloque con columnas.

Uso, desde codigo/, una sola vez, despues de septima_pasos.py y antes de dorso.py:
  python3 tools/circunvalar/norte/septima_muros.py vias.json && python3 tools/circunvalar/dorso.py vias.json septima arregla
Las tablas se llenaron a ojo con una foto de Mapillary cada 50 m. Alturas y distancias son aproximadas. Los grafitis son dibujos propios.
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
from bordes import Piezas, guarda, lee, suave  # noqa: E402
from mundo import CERROS, une  # noqa: E402
from septima_calle import MUROS as VIEJOS  # noqa: E402

patios.CERROS = ronda.CERROS = CERROS.parent / 'septima'
patios.MOJON.update(rojo=3)
TERRACOTA = 'ladrillo_hueco', .14, .08   # la cara lisa de un ladrillo, estirada: panete terracota
# via, de, a, distancias al eje: muros, setos y rejas que salen
QUITA = [('SEN', 5488, 5600, 5.5, 17), ('SEN', 7538, 7746, 5.5, 15), ('SEN', 9244, 9300, 5.5, 15), ('SEN', 18015, 18250, 4.5, 12), ('SEN', 18290, 18330, 4.5, 12)]
# via, puntos (metro, distancia al eje, alto), textura, fila del dibujo, reja encima. Distancia positiva: a la derecha de quien va
PAREDES = [
    ('SEN', [(5488, 10, 1.2), (5548, 10.2, 1.4), (5562, 12.6, 1.8), (5588, 14.8, 2.2)], 'i_qpiedra', None, 0),
    ('SEN', [(5594, 10.4, 2.4), (5626, 10.4, 3.2)], 'i_qpiedra', None, 0),
    ('SEN', [(5652, 14, .8), (5690, 14, .8)], 'i_qpiedra', None, 1.2),
    ('SEN', [(7538, 10, 1.8), (7572, 10, 1.8)], 'piedra', None, 0),
    ('SEN', [(7602, 10, 2.5), (7640, 10, 2.6)], 'graf_muro', 0, 0),
    ('SEN', [(7708, 11, 2.7), (7744, 11.4, 2.7)], 'graf_muro', 2, 0),
    ('SEN', [(7746, 11.4, 2.4), (7786, 11, 2.4)], 'graf_otro', 2, 0),
    ('SEN', [(9186, 9.6, 2.2), (9210, 9.6, 2.2)], 'graf_arte', 2, 0),
    ('SEN', [(9210, 9.6, 2.2), (9246, 9.6, 2.3)], 'graf_otro', 1, 0),
    ('SEN', [(9250, 10.4, 3.3), (9260, 10.6, 3.3)], 'graf_otro', 0, 0),
    ('SEN', [(9264, 11, 2.6), (9292, 11.6, 2.6)], 'graf_otro', 2, 0),
]
# via, de, a, material y alto de cada escalon del muro que va sobre el barranco
BARRANCOS = [('SEN', 18016, 18172, 'terracota', [(18016, 2.6), (18068, 2.1), (18084, 1.6), (18094, 2.8), (18114, 1.7)]), ('SEN', 18174, 18246, 'bloque', [(18174, 2.5)]),
             ('SEN', 18292, 18330, 'bloque', [(18292, 2.4)])]
# via, de, a, distancia al eje, alto: muro negro con trazos geometricos blancos y rojos
NEGROS = [('SET', 1180, 1314, 9.5, 2.1), ('SET', 1390, 1438, 9.5, 2.1)]
TORRE = ('SEN', 9262, 11.6, 4.2)


class Eje(patios.Via):
    def sq(self, x, z):
        if not hasattr(self, 'arbol'):
            self.arbol = cKDTree(np.c_[self.x, self.z])
        d, j = self.arbol.query(np.c_[x, z])
        q = (x - self.x[j]) * np.cos(self.h[j]) + (z - self.z[j]) * np.sin(self.h[j])
        return self.s[j], np.where(d < 60, q, 999)

    def linea(self, s, q):
        """Puntos sobre el terreno, hacia donde queda la via, y si alli cabe un muro."""
        P, nombre = self.suelo(s, q)
        ok = np.isfinite(P[:, 1]) & ~np.char.startswith(nombre.astype(str), 'asfalto') & ~np.char.startswith(nombre.astype(str), 'losa')
        P[:, 1] = suave(np.where(np.isfinite(P[:, 1]), P[:, 1], np.interp(s, self.s, self.y)), 3)
        n = (np.stack(self.en(s, q - np.sign(q)), -1) - P) * [1, 0, 1]
        return P, n / np.linalg.norm(n, axis=1)[:, None], ok


def pared(Z, P, n, s, alto, textura, fila, grueso=.22):
    """Muro de alto variable. Con fila, el alto entero muestra una de las tres franjas del dibujo."""
    up = np.array([0, 1., 0])
    A, B = P - up * .5, P + up * alto[:, None]
    for g in (1, -1):
        e = n * grueso / 2 * g
        if fila is None:
            Z.cinta(A + e, B + e, s * g / 4, (alto + .5) / 4, 0, n * g, textura, 'medio')
        else:
            Z.cinta(P + e, B + e, s * -g / (3 * alto.mean()), (fila + .985) / 3, (fila + .03) / 3, n * g, textura, 'medio')
            Z.cinta(A + e, P + e, s / 4, .15, 0, n * g, 'concreto', 'medio')
    e = n * (grueso / 2 + .04)
    Z.cinta(B - e, B + e, s / 4, 0, .07, up, 'concreto', 'medio')
    for i, o in ((0, 1), (-1, -1)):
        e, t = n[i] * grueso / 2, (P[i] - P[i + o]) * [1, 0, 1]
        Z.cara([A[i] - e, A[i] + e, B[i] + e, B[i] - e], [[0, 1], [.06, 1], [.06, 0], [0, 0]], t, 'concreto', 'medio')
    Z.choque(P, float(alto.max()), 0)


# Trazos por modulo de 6 m: de, a, abajo, arriba (fraccion del alto) y color
TRAZOS = [[(.3, .8, .08, .92, 'blanco'), (.8, 2.6, .72, .92, 'blanco'), (2.1, 2.6, .08, .72, 'blanco'), (4.6, 4.8, 0, 1, 'rojo')],
          [(.4, 2.8, .08, .26, 'blanco'), (.4, 2.8, .74, .92, 'blanco'), (1.3, 1.8, .26, .74, 'blanco'), (3.6, 4.1, .08, .92, 'blanco'), (5.2, 5.4, 0, 1, 'rojo')],
          [(.3, .8, .08, .92, 'blanco'), (.8, 2.4, .42, .58, 'blanco'), (2.4, 2.9, .08, .92, 'blanco'), (3.9, 5.6, .08, .26, 'blanco'), (3.9, 4.4, .26, .92, 'blanco')]]


def negro(Z, V, de, a, q, alto, azar):
    s, up = np.arange(de, a + .1, 2.), np.array([0, 1., 0])
    P, n, ok = V.linea(s, np.full(len(s), float(q)))
    en = lambda x: np.array([np.interp(x, s, P[:, k]) for k in range(3)])
    for i in patios.seguidos(ok, 3):
        pared(Z, P[i], n[i], s[i], np.full(len(P[i]), alto), 'concreto_muro', None)
        for A, B, m in zip(P[i], P[i][1:], n[i]):
            e = m * .125
            patios.tapa(Z, [A + e - up * .3, B + e - up * .3, B + e + up * (alto - .06), A + e + up * (alto - .06)], m, 'negro')
        for x in np.arange(s[i][0], s[i][-1] - 6, 6.):
            for d0, d1, y0, y1, color in TRAZOS[azar.integers(3)]:
                A, B = en(x + d0), en(x + d1)   # los trazos largos siguen el quiebre del terreno sin despegarse
                m = n[np.abs(s - x - d0).argmin()]
                e = m * .15
                patios.tapa(Z, [A + e + up * alto * y0, B + e + up * alto * y0, B + e + up * alto * min(y1, .96), A + e + up * alto * min(y1, .96)], m, color, 'cerca')
    return P


def barranco(Z, V, de, a, piel, escalones):
    """Talud oscuro junto a la cuneta, grama encima y el muro atras."""
    s, up = np.arange(de, a + .1, 2.), np.array([0, 1., 0])
    b = V.b(s, 1)
    pie, n, ok = V.linea(s, b + 1.9)
    fin = np.clip(np.minimum(s - de, a - s) / 5, 0, 1)
    sube = 1.25 * fin + .05
    alza = np.interp(s, V.s, V.y) + sube
    lomo, _, _ = V.linea(s, b + 2.7)
    atras, _, _ = V.linea(s, b + 4.1)
    lomo[:, 1], atras[:, 1] = np.maximum(alza, lomo[:, 1] + .06), np.maximum(alza + .12, atras[:, 1] + .06)
    pie[:, 1] -= .15
    Z.cinta(pie, lomo, s / 3, (lomo[:, 1] - pie[:, 1]) / 3, 0, n, 'seto', 'medio')
    Z.cinta(lomo, atras, s / 4, 0, .37, up, 'pasto', 'medio')
    Z.choque(lomo, .3, 2)
    for i, (d0, alto) in enumerate(escalones):
        d1 = escalones[i + 1][0] if i + 1 < len(escalones) else s[-1]
        k = (s >= d0) & (s <= d1)
        P, m, u = atras[k], n[k], s[k]
        if piel == 'terracota':
            pared(Z, P, m, u, np.full(len(P), .7), 'i_qpiedra', None, .34)
            y = P[:, 1].max() + alto   # el borde de arriba es horizontal y cambia por escalones
            A, B = P + up * .7, P * [1, 0, 1] + up * np.maximum(y, P[:, 1] + 1.6)[:, None]
            piel_, u0, v0 = TERRACOTA
            c = u0 + .01 * np.sin(u / 7)
            for g in (1, -1):
                Z.cinta(A + m * .11 * g, B + m * .11 * g, c, v0, v0 + .01, m * g, piel_, 'medio')
            Z.cinta(B - m * .15, B + m * .15, c, v0, v0 + .01, up, piel_, 'medio')
            for j, o in ((0, 1), (-1, -1)):
                Z.cara([A[j] - m[j] * .11, A[j] + m[j] * .11, B[j] + m[j] * .11, B[j] - m[j] * .11], [[u0, v0]] * 4, P[j] - P[j + o], piel_, 'medio')
        else:
            pared(Z, P, m, u, np.full(len(P), alto), 'concreto_muro', None, .16)
            t = (P[-1] - P[0])[[0, 2]]
            for p in P[::1]:
                Z.caja(p[[0, 2]], t / np.hypot(*t), .22, .34, p[1] - .4, p[1] + alto + .12, 'concreto', 'medio')
        Z.choque(P, alto + .7, 0)
    return np.vstack([(atras + lomo) / 2, atras])


def quita(ejes, A, cuenta):
    def zona(x, z):
        out = np.zeros(len(x), bool)
        for via, de, a, q0, q1 in QUITA:
            s, q = ejes[via].sq(x, z)
            out |= (s > de) & (s < a) & (q > q0) & (q < q1)
        return out
    archivos = {f for V in ejes.values() for f in V.archivos}
    for f in sorted(archivos):
        mallas, toca, V = lee(f), False, next(iter(ejes.values()))
        borrados = []
        for paso in (0, 1):
            for m in mallas:
                if m['t'] not in ('medio', 'cerca') or m['k'] not in 'abc' or not len(m['f']):
                    continue
                p = m['p'][m['f']]
                capa = np.array(V.R[m['k']])[m['l'][m['f'][:, 0]]]
                if not paso:
                    k = np.isin(capa, VIEJOS) & zona(*p.mean(1)[:, [0, 2]].T)
                    borrados.append(p[k].reshape(-1, 3))
                elif len(borrados) and sum(map(len, borrados)):   # las tapas de lo que salio
                    d = cKDTree(np.vstack(borrados)).query(p.reshape(-1, 3))[0].reshape(-1, 3)
                    k = (capa == 'concreto') & (d < .3).all(1)
                else:
                    continue
                if k.any():
                    m['f'], toca = m['f'].copy(), True
                    m['f'][k] = m['f'][k][:, :1]
                    cuenta['quitados'] += int(k.sum())
        if toca:
            guarda(f, mallas)
    T = ronda.lee_tabla(A, 'choques.bin', 8)
    k = zona((T[:, 0] + T[:, 2]) / 200, (T[:, 1] + T[:, 3]) / 200) & (T[:, 6] == 0) & (T[:, 5] - T[:, 4] < 420)
    T[k, 2:4], T[k, 4:6] = T[k, :2], 0
    ronda.deja(A, 'choques.bin', T, np.ones(len(T), bool))
    cuenta['choques quitados'] = int(k.sum())


def principal(vias):
    cuenta, A = collections.Counter(), type('A', (), {'cerros': True})
    nombres = sorted({t[0] for t in PAREDES + BARRANCOS + QUITA + NEGROS})
    quita({v: Eje(vias, v) for v in nombres}, A, cuenta)
    ejes = {v: Eje(vias, v) for v in nombres}
    Z, lineas = Piezas(ejes[nombres[0]].R), []
    for via, puntos, textura, fila, encima in PAREDES:
        V, (d, q, h) = ejes[via], np.array(puntos).T
        s = np.arange(d[0], d[-1] + .1, 2.)
        P, n, ok = V.linea(s, np.interp(s, d, q))
        alto = np.interp(s, d, h)
        if not ok.all():
            print('sin muro sobre la calle', via, s[~ok])
        for i in patios.seguidos(ok, 3):
            pared(Z, P[i], n[i], s[i], alto[i], textura, fila)
            if encima:
                up = np.array([0, 1., 0])
                Z.cinta(P[i] + up * alto[i][:, None], P[i] + up * (alto[i][:, None] + encima), s[i] / 2, .99, .01, n[i], 'reja_negra', 'cerca')
            lineas.append(P[i])
            cuenta['metros'] += round(np.ptp(s[i]))
    for via, de, a, piel, escalones in BARRANCOS:
        lineas.append(barranco(Z, ejes[via], de, a, piel, escalones))
        cuenta['metros'] += a - de
    azar = np.random.default_rng(7)
    for via, de, a, q, alto in NEGROS:
        lineas.append(negro(Z, ejes[via], de, a, q, alto, azar))
        cuenta['metros'] += a - de
    via, s, q, alto = TORRE
    P, n, _ = ejes[via].linea(np.array([s, s + 1.]), np.full(2, float(q)))
    u = (P[1] - P[0])[[0, 2]]
    c = P[0][[0, 2]]
    u /= np.hypot(*u)
    v = np.array([-u[1], u[0]])
    y = P[0][1]
    for i in range(4):
        w = [u, v, -u, -v][i]
        o = np.array([-w[1], w[0]])
        a, b = c + w * 1. - o * 1., c + w * 1. + o * 1.
        Z.cara([[a[0], y - .5, a[1]], [b[0], y - .5, b[1]], [b[0], y + alto, b[1]], [a[0], y + alto, a[1]]], [[.1, .98], [.3, .98], [.3, .7], [.1, .7]], [w[0], 0, w[1]],
               'graf_otro', 'medio')
    e = [c + u * 1. * i + v * 1. * j for i, j in ((1, 1), (1, -1), (-1, -1), (-1, 1))]
    patios.tapa(Z, [[k[0], y + alto, k[1]] for k in e], [0, 1, 0], 'gris')
    Z.choque(np.array([[k[0], y, k[1]] for k in e + e[:1]]), alto, 0)
    # Ni arboles dentro de los muros
    G = ronda.lee_tabla(A, 'arboles.bin', 6)
    k = cKDTree(np.vstack(lineas)[:, [0, 2]]).query(G[:, :2] / 10)[0] < 1.5
    G[k, 3] = 0   # alto cero: el juego no lo siembra
    ronda.deja(A, 'arboles.bin', G, np.ones(len(G), bool))
    cuenta['arboles quitados'] = int(k.sum())
    nuevas = collections.defaultdict(list)
    for m in [m for L in Z.mallas().values() for m in L]:
        c = (m['p'].min(0) + m['p'].max(0)) / 2
        nuevas['z-%d_%d' % (np.floor(c[0] / 1024), np.floor(c[2] / 1024))].append(m)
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
