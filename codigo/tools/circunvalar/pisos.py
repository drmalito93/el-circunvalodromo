"""Pone la entrada a la altura del anden en los edificios cuyo primer piso quedo bajo tierra o en el aire.

Uso, desde codigo/, una sola vez y despues de volumen.py:
  python3 tools/circunvalar/pisos.py vias.json
El mapa apoya cada edificio en el punto mas bajo del lote. En loma, la porteria queda enterrada hacia la via, o arriba de un
zocalo. Aqui no se mueve el edificio, porque su altura casi siempre coincide con las fotos: sobre la pared va un pano delgado con el primer
piso, desde el anden hasta la linea de piso que sigue.
"""
import collections
import json
import pathlib
import sys

import numpy as np
from scipy.spatial import cKDTree

import fachadas as fa
from bordes import PISTA, Piezas, guarda, lee
from fachadas_fotos import edificios
from mundo import Escena, archivos, hojas, normales, une
from volumen import CLASE, tramos

CERCA, GRUESO, ARRIBA = 60, .16, np.array([0, 1., 0])
BAJOS = ('1', 'pbv', 'casa0', 'local0', 'local1')


def pano(Z, en, q, a, b, y0, y1, ua, ub, va, vb, piel):
    """Pano pegado a la pared, con sus cantos. va es la v de abajo."""
    p = lambda x, y, d: en(x) * (1, 0, 1) + ARRIBA * y + q * d
    r = en(1.) - en(0.)
    Z.cara([p(a, y0, GRUESO), p(b, y0, GRUESO), p(b, y1, GRUESO), p(a, y1, GRUESO)], [[ua, va], [ub, va], [ub, vb], [ua, vb]], q, piel, 'medio')
    k = GRUESO / 4
    for x, n in ((a, -r), (b, r)):
        Z.cara([p(x, y0, 0), p(x, y0, GRUESO), p(x, y1, GRUESO), p(x, y1, 0)], [[0, 1], [k, 1], [k, 0], [0, 0]], n, 'concreto', 'medio')
    return p


def principal(vias):
    P, F, I, N, nom, num = edificios()
    UV = np.vstack([m['uv'] for f in archivos() for m in lee(f) if m['t'] in ('suelo', 'medio', 'cerca')])
    n, area = normales(P, F)
    eje = np.vstack([np.array(vias[k])[:, 1:4] for k in 'SN'])
    K, Z, cuenta = cKDTree(eje[:, [0, 2]]), Piezas(hojas()), collections.Counter()
    c = P[F].mean(1)
    muro = np.flatnonzero((num >= 0) & (np.abs(n[:, 1]) < .1) & (area > .5) & np.char.startswith(nom, 'f_'))
    d, j = K.query(c[muro][:, [0, 2]])
    muro = muro[(d < CERCA) & (((eje[j] - c[muro]) * n[muro]).sum(1) > .12 * d)]
    es_suelo = np.array([x[2] == 'suelo' for x in N])[I[:, 0]]
    suelo, planos = Escena(P, F[es_suelo]), collections.defaultdict(list)
    for t in muro:
        q = n[t] * (1, 0, 1)
        q /= np.linalg.norm(q)
        planos[(num[t], *np.round(q, 2), round(float(P[F[t, 0]] @ q), 1))].append(t)
    todo = Escena(P, F)

    def pared(en, q, xs, ys):
        """Cuanto sobresale la pared en esos puntos, o None si en alguno no hay pared cerca."""
        o = np.array([en(x) * (1, 0, 1) + q * 1.6 + ARRIBA * y for x in xs for y in ys])
        i, t = todo.rayo(o, np.tile(-q, (len(o), 1)))
        return None if (i < 0).any() or t.max() > 2.6 or np.ptp(t) > .7 else 1.6 - float(t.min())
    hechos = []
    for (e, *_), T in planos.items():
        T = np.array(T)
        abajo = T[[nom[t] in CLASE and CLASE[nom[t]][0] in BAJOS for t in T]]
        if not len(abajo):
            continue
        q = n[T[0]] * (1, 0, 1)
        q /= np.linalg.norm(q)
        r, fondo = np.array([q[2], 0, -q[0]]), float(P[F[T[0], 0]] @ q)
        llano = lambda x: r * x + q * fondo
        for piel in set(nom[abajo]):
            ii = abajo[nom[abajo] == piel]
            x, y = P[F[ii]] @ r, P[F[ii]][:, :, 1]
            y0, y1 = float(y.min()), float(y.max())
            if y1 - y0 > 3.6 or y1 - y0 < 2.4:
                continue
            A = np.linalg.solve(np.c_[x[0], y[0], np.ones(3)], UV[F[ii[0]]])
            if abs(A[1, 1]) < 1e-3 or abs(A[0, 0]) < 1e-3:
                continue
            for a, b in tramos([(v.min(), v.max()) for v in x]):
                w, en = b - a, llano
                if w < 2.6:
                    continue
                k = np.linspace(a + .4, b - .4, max(3, int(w / 2)))
                o = np.array([en(v) + q * .9 + ARRIBA * (y1 + 1.5) for v in k])
                i, t = suelo.rayo(o, np.tile(-ARRIBA, (len(k), 1)))
                if (i < 0).any():
                    continue
                g = y1 + 1.5 - t
                piso, h = float(np.median(g)), float(np.median(g)) - y0
                cambio = float(np.ptp(g))
                if cambio > 2.6:
                    cuenta['en mucha loma'] += 1
                    continue
                u = [v * A[0, 0] + A[2, 0] for v in (a, b)]
                va, vb = (float(v * A[1, 1] + A[2, 1]) for v in (y0 + 1e-3, y1 - 1e-3))
                if h > 1:   # enterrado
                    linea = y0 + 3 * np.ceil((piso + 2.2 - y0) / 3)
                    if pared(en, q, (a + .3, (a + b) / 2, b - .3), (piso + .6, linea - .3) + ((linea + 1,) if h > 2.2 else ())) is None:
                        cuenta['casas bajo la via'] += 1
                        continue
                    alto = float(np.clip(linea - piso, 2.4, 3.6))
                    tipo = 'subidos'
                elif h < -2.1:   # en el aire
                    linea, tipo = y0, 'bajados'
                    alto = float(np.clip(-h, 2.1, 3.6))
                else:
                    continue
                sale = pared(en, q, (a + .3, (a + b) / 2, b - .3), (piso + .6, linea - .3))
                if sale is None:
                    continue
                en = lambda x, f=fondo + max(sale, 0): r * x + q * f
                pano(Z, en, q, a, b, linea - alto, linea, *u, va, vb, piel)
                if linea - alto > g.min() - .2:   # zocalo
                    z0 = float(g.min()) - .3
                    H = linea - alto - z0
                    pano(Z, en, q, a, b, z0, linea - alto, 0, w / 4, H / 4, 0, 'concreto')
                p = lambda x, y, d: en(x) * (1, 0, 1) + ARRIBA * y + q * d
                Z.cara([p(a, linea, GRUESO), p(b, linea, GRUESO), p(b, linea, 0), p(a, linea, 0)], [[0, .1], [w / 4, .1], [w / 4, 0], [0, 0]], ARRIBA, 'concreto', 'medio')
                cuenta[tipo] += 1
                hechos.append((int(e), tipo, round(h, 1), [round(float(v), 1) for v in en((a + b) / 2) + ARRIBA * piso]))
                if tipo == 'bajados':   # el primer piso de antes pasa a ser el segundo
                    otro = piel[:-1] + '1' if piel.endswith('0') else None
                    arriba = [t for t in T if nom[t] in CLASE and CLASE[nom[t]][0] not in BAJOS and P[F[t]][:, 1].min() < y1 + .1]
                    if otro in CLASE and otro in hojas()['a'] + hojas()['b']:
                        pano(Z, en, q, a, b, y0, y1, *u, va, vb, otro)
                    elif arriba:
                        B = np.linalg.solve(np.c_[P[F[arriba[0]]] @ r, P[F[arriba[0]]][:, 1], np.ones(3)], UV[F[arriba[0]]])
                        f = lambda x, y: np.array([x, y, 1]) @ B
                        # el mismo dibujo, un piso mas abajo
                        s = f(a, y1), f(b, y1 + 3)
                        pano(Z, en, q, a, b, y0, y1, s[0][0], s[1][0], s[0][1], s[1][1], nom[arriba[0]])
    for banda, mallas in Z.mallas().items():
        guarda(PISTA / f'{banda}.bin', une(lee(PISTA / f'{banda}.bin'), mallas))
    print(dict(cuenta), 'edificios', len({x[0] for x in hechos}), 'triangulos', 2 * sum(map(len, Z.caras.values())))
    return hechos


if __name__ == '__main__':
    h = principal(json.loads(pathlib.Path(sys.argv[1]).read_text()))
    if len(sys.argv) > 2:
        pathlib.Path(sys.argv[2]).write_text(json.dumps(h))
