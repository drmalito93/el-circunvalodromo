"""Los puentes de La Septima como en las fotos: los peatonales de concreto con baranda amarilla, los de cercha metalica y las columnas de la Calle 100.

Uso, desde codigo/, una sola vez y despues de septima_calle.py:
  python3 tools/circunvalar/norte/septima_pasos.py vias.json && python3 tools/circunvalar/dorso.py vias.json septima arregla
El tipo de cada puente se vio en fotos de Mapillary; los tres del norte de la tabla sin foto cercana se dejan como sus vecinos, de concreto.
"""
import collections
import pathlib
import sys

import numpy as np
from scipy.spatial import cKDTree

AQUI = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parent))
import patios  # noqa: E402
import ronda  # noqa: E402
from bordes import Piezas, guarda, lee  # noqa: E402
from mundo import CERROS, une  # noqa: E402

patios.CERROS = ronda.CERROS = CERROS.parent / 'septima'
patios.MOJON.update(rojo=3, azul=1, cemento=12)
MOJON, barra = patios.MOJON, patios.barra
# via, metro, tipo
PEATONALES = [('SEN', 6898, 'concreto'), ('SEN', 7876, 'cercha'), ('SEN', 10348, 'cercha'), ('SEN', 18278, 'concreto'), ('SEN', 18564, 'concreto'),
              ('SEN', 19630, 'concreto'), ('SEN', 20672, 'concreto'), ('SEN', 21924, 'concreto')]
CIEN = [('SET', 9464, -8.1), ('SET', 9464, 7.6), ('SEN', 1016, 7.8)]   # filas de columnas: via, metro y distancia al eje


def color(uv):
    return np.floor(uv[..., 0] % 1 * 16).astype(int)


def columna(Z, x, z, y0, y1, r=.6):
    """Columna redonda con las franjas de la bandera pintadas abajo, y capitel."""
    a = np.arange(10) * 2 * np.pi / 10
    for i in range(10):
        c, d = a[i], a[(i + 1) % 10]
        P, Q = np.array([x + r * np.cos(c), z + r * np.sin(c)]), np.array([x + r * np.cos(d), z + r * np.sin(d)])
        n = [np.cos((c + d) / 2), 0, np.sin((c + d) / 2)]
        franjas = [(y0 - .5, y0 + .45, 'rojo'), (y0 + .45, y0 + .75, 'azul'), (y0 + .75, y0 + 2., 'amarillo'), (y0 + 2., y1, None)]
        for h0, h1, tono in franjas:
            uv = [[(MOJON[tono] + .5) / 16, .5]] * 4 if tono else [[i * .1, h0 / 4], [i * .1 + .1, h0 / 4], [i * .1 + .1, h1 / 4], [i * .1, h1 / 4]]
            Z.cara([[P[0], h0, P[1]], [Q[0], h0, Q[1]], [Q[0], h1, Q[1]], [P[0], h1, P[1]]], uv, n, 'pal_ext' if tono else 'concreto', 'medio')


def cien(Z, vias, cuenta):
    puestas = []
    for nombre, metro, q in CIEN:
        V = patios.Via(vias, nombre)
        s = np.arange(metro - 30, metro + 30, .5)
        h = np.interp(s, V.s, V.h)
        P = np.stack(V.en(s, np.full(len(s), q)), -1)
        # Lo de encima y lo de debajo del tablero, en la misma vertical
        techo = V.suelo(s, np.full(len(s), q))[0][:, 1]
        bajo = techo > P[:, 1] + 4
        if not bajo.any():
            print('sin tablero', nombre, metro, q)
            continue
        a, b = s[bajo].min(), s[bajo].max()
        for c in np.linspace(a + 1.3, b - 1.3, max(2, int((b - a) // 4.5) + 1)):
            i = np.abs(s - c).argmin()
            if any(np.hypot(P[i, 0] - x, P[i, 2] - z) < 3 for x, z in puestas):
                continue
            puestas.append((P[i, 0], P[i, 2]))
            piso = P[i, 1] + .1
            columna(Z, P[i, 0], P[i, 2], piso, techo[i] - 1.05)
            t = np.array([-np.sin(h[i]), np.cos(h[i])])
            Z.choque(np.array([[P[i, 0] - t[0] * .6, piso, P[i, 2] - t[1] * .6], [P[i, 0] + t[0] * .6, piso, P[i, 2] + t[1] * .6]]), 5, 0)
            cuenta['columnas'] += 1
        # Viga cabezal y murete amarillo entre columnas
        i, j = np.abs(s - a - .3).argmin(), np.abs(s - b + .3).argmin()
        t = (P[j] - P[i])[[0, 2]]
        L = np.hypot(*t)
        m = (P[i] + P[j]) / 2
        Z.caja(m[[0, 2]], t / L, L, 1.3, min(techo[i], techo[j]) - 1.9, min(techo[i], techo[j]) - 1.05, 'concreto', 'medio')
        if q < 0:
            K = V.en(np.array([a - 4, b + 4]), np.full(2, q))
            K = np.stack(K, -1)
            k = [np.linspace(K[0], K[1], 9)[x] for x in range(9)]
            for A, B in zip(k, k[1:]):
                e = (B - A)[[0, 2]]
                n = np.array([-e[1], 0, e[0]]) / np.hypot(*e)
                for g in (1, -1):
                    y = np.array([[A[0], A[1] - .2, A[2]], [B[0], B[1] - .2, B[2]], [B[0], B[1] + .75, B[2]], [A[0], A[1] + .75, A[2]]]) + n * .14 * g
                    patios.tapa(Z, y, n * g, 'amarillo')
                patios.tapa(Z, [A + [0, .75, 0] + n * .14, B + [0, .75, 0] + n * .14, B + [0, .75, 0] - n * .14, A + [0, .75, 0] - n * .14], [0, 1, 0], 'amarillo')
            Z.choque(np.array(k), .75, 0)


def cornisa(Z, archivos, centro, cuenta):
    """Borde del tablero de la Calle 100: repisa volada, junta oscura y baranda metalica sobre el parapeto."""
    tramos = {}
    for f, mallas, _ in archivos.values():
        for m in mallas:
            if m['t'] != 'medio' or m['k'] != 'b' or not len(m['f']):
                continue
            p = m['p'][m['f']]
            p = p[np.hypot(*(p.mean(1)[:, [0, 2]] - centro).T) < 80]
            for q in p:
                for i in range(3):   # arista vertical de 1,95 m: solo la tienen los costados del tablero
                    a, b, c = q[i], q[(i + 1) % 3], q[(i + 2) % 3]
                    if np.hypot(*(a - b)[[0, 2]]) < .02 and abs(abs(a[1] - b[1]) - 1.95) < .06 and .5 < np.hypot(*(c - a)[[0, 2]]) < 3.5:
                        # c es el alto o el bajo del otro extremo
                        ya, alta = max(a[1], b[1]), abs(c[1] - max(a[1], b[1])) < abs(c[1] - min(a[1], b[1]))
                        A, B = np.array([a[0], ya, a[2]]), np.array([c[0], c[1] if alta else c[1] + 1.95, c[2]])
                        k = tuple(sorted([tuple(np.round(A, 1)), tuple(np.round(B, 1))]))
                        tramos[k] = (A, B)
    if not tramos:
        return
    M = np.array([(A + B) / 2 for A, B in tramos.values()])[:, [0, 2]]
    c = M.mean(0)
    eje = np.linalg.svd(M - c)[2][0]
    for A, B in tramos.values():
        t = (B - A) / np.linalg.norm(B - A)
        if abs(t[[0, 2]] @ eje) < .7:
            continue
        n = np.array([-eje[1], 0, eje[0]])
        n *= np.sign(((A + B)[[0, 2]] / 2 - c) @ n[[0, 2]])
        def banda(y0, y1, d, textura):
            q = [A + n * d + [0, y0, 0], B + n * d + [0, y0, 0], B + n * d + [0, y1, 0], A + n * d + [0, y1, 0]]
            if textura == 'concreto':
                L = np.linalg.norm(B - A) / 4
                Z.cara(q, [[0, .06], [L, .06], [L, 0], [0, 0]], n, 'concreto', 'medio')
            else:
                patios.tapa(Z, q, n, textura)
        banda(-1.08, -.82, .3, 'concreto')
        banda(-1.3, -1.08, .02, 'oscuro')
        for y, up in ((-1.08, -1), (-.82, 1)):
            q = [A + [0, y, 0], B + [0, y, 0], B + n * .3 + [0, y, 0], A + n * .3 + [0, y, 0]]
            Z.cara(q, [[0, 0], [.5, 0], [.5, .1], [0, .1]], [0, up, 0], 'concreto', 'medio')
        up = np.array([0, .38, 0])
        barra(Z, A - n * .1 + up, B - n * .1 + up, .1, 'gris')
        barra(Z, A - n * .1, A - n * .1 + up, .09, 'gris')
        cuenta['cornisa'] += 1


def principal(vias):
    import json
    J, cuenta = json.load(open(vias)), collections.Counter()
    V0 = patios.Via(vias, 'SEN')
    R, Z = V0.R, Piezas(V0.R)
    capa, conc = list(R['b']).index('pal_ext'), list(R['b']).index('concreto')
    ejes = {k: np.array(J[k]) for k in ('SEN', 'SET', 'SES') if k in J}
    sitios = []
    for via, metro, tipo in PEATONALES:
        r = ejes[via][np.abs(ejes[via][:, 0] - metro).argmin()]
        sitios.append((r[1], r[3], r[2]))
    T = cKDTree(np.array(sitios)[:, :2])
    archivos = {}
    for f in sorted(patios.CERROS.glob('z-*_*.bin')):
        mallas, toca = lee(f), False
        for m in mallas:
            if m['t'] != 'medio' or m['k'] != 'b' or not len(m['f']):
                continue
            F = m['f']
            p, u = m['p'][F], m['uv'][F]
            c = p.mean(1)
            d, j = T.query(c[:, [0, 2]])
            y = np.array(sitios)[j, 2]
            k = (m['l'][F[:, 0]] == capa) & (d < 75) & (c[:, 1] > y + 4.) & (c[:, 1] < y + 8.2)
            if not k.any():
                continue
            alto, tono = np.ptp(p[..., 1], 1), color(u[:, 0])
            fascia = k & (tono == 2) & (np.abs(alto - .55) < .08)
            if not fascia.any():
                continue
            cerca = cKDTree(c[fascia][:, [0, 2]]).query(c[:, [0, 2]])[0] < 3
            concreto = np.array([PEATONALES[i][2] == 'concreto' for i in j])
            baranda = k & cerca & ~fascia & ((alto < .07) | (np.abs(alto - 1.18) < .05)) & (np.abs(np.cross(p[:, 1] - p[:, 0], p[:, 2] - p[:, 0])[:, 1]) < 1e-3)
            tablero = k & cerca & ~fascia & ~baranda
            m['uv'], m['l'] = m['uv'].copy(), m['l'].copy()

            def pinta(que, tono):
                m['uv'][np.unique(F[que])] = [(MOJON[tono] + .5) / 16, .5]
            pinta(baranda & concreto, 'amarillo')
            pinta(baranda & ~concreto, 'amarillo')
            pinta(fascia & ~concreto, 'oscuro')
            pinta(tablero & ~concreto, 'gris')
            for que in (fascia & concreto, tablero & concreto):
                v = np.unique(F[que])
                q = m['p'][v]
                m['l'][v] = conc
                largo = q[:, 0] + q[:, 2]
                m['uv'][v] = np.c_[largo / 4 - np.floor(largo.min() / 4), np.where(que is None, 0, (q[:, 1] - q[:, 1].min()) / 4)] if len(v) else m['uv'][v]
            toca = True
            cuenta['fascia'] += int(fascia.sum())
            cuenta['baranda'] += int(baranda.sum())
            # Cada tramo de 4 m, una vez
            vistos = set()
            for t in np.flatnonzero(fascia):
                q = p[t]
                lo = q[q[:, 1] < q[:, 1].min() + .02]
                hi = q[q[:, 1] > q[:, 1].max() - .02]
                e = lo if len(lo) == 2 else hi
                A, B = e[np.lexsort((e[:, 2], e[:, 0]))]
                A, B = A * [1, 0, 1] + [0, q[:, 1].min(), 0], B * [1, 0, 1] + [0, q[:, 1].min(), 0]
                clave = tuple(np.round(np.r_[A, B], 1))
                if clave in vistos:
                    continue
                vistos.add(clave)
                n = np.cross(B - A, [0, 1, 0])
                n /= np.linalg.norm(n)
                L = np.linalg.norm(B - A)
                if concreto[t]:   # la viga es mas honda que la losa
                    for g in (1, -1):
                        Z.cara([A - [0, .42, 0], B - [0, .42, 0], B, A], [[0, .1], [L / 4, .1], [L / 4, 0], [0, 0]], n * g, 'concreto', 'medio')
                else:
                    piso, up = np.array([0, .55, 0]), np.array([0, 2.5, 0])
                    barra(Z, A + piso + up, B + piso + up, .14, 'gris', 'medio')
                    M = (A + B) / 2
                    for P in (A, M):
                        barra(Z, P + piso, P + piso + up, .09, 'gris')
                    for P, Q in ((A, M), (B, M)):
                        barra(Z, P + piso, Q + piso + up, .08, 'gris')
                    cuenta['cercha'] += 1
        archivos[f.stem] = (f, mallas, toca)
    cien(Z, vias, cuenta)
    r = ejes['SET'][np.abs(ejes['SET'][:, 0] - CIEN[0][1]).argmin()]
    cornisa(Z, archivos, r[[1, 3]], cuenta)
    nuevas = collections.defaultdict(list)
    for m in [m for L in Z.mallas().values() for m in L]:
        c = (m['p'].min(0) + m['p'].max(0)) / 2
        nuevas['z-%d_%d' % (np.floor(c[0] / 1024), np.floor(c[2] / 1024))].append(m)
    for n, (f, mallas, toca) in archivos.items():
        if n in nuevas or toca:
            guarda(f, une(mallas, nuevas.pop(n, [])))
    if nuevas:
        print('sin archivo', list(nuevas))
    A = type('A', (), {'cerros': True})
    q = np.array(Z.choques, float).reshape(-1, 8)
    q[:, 4:6] -= 2000
    q[:, :6] = np.round(q[:, :6] * 100)
    tabla = np.vstack([ronda.lee_tabla(A, 'choques.bin', 8), q.astype(int)])
    ronda.deja(A, 'choques.bin', tabla, np.ones(len(tabla), bool))
    print(dict(cuenta))


if __name__ == '__main__':
    principal(sys.argv[1])
