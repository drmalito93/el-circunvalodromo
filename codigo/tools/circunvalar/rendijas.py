"""Cierra las rendijas entre el borde de arriba de un muro y el terreno que tiene detras.

Uso, desde codigo/, despues de grafitis.py: python3 tools/circunvalar/rendijas.py vias.json
Mira desde el carro hacia los muros de TRECHOS, cada metro y de abajo arriba. Donde el terreno de atras no llega hasta el muro, pone
una franja de monte que tapa ese espacio y un remate de concreto.
"""
import json
import pathlib
import sys

import numpy as np
from scipy.spatial import cKDTree

from bordes import PISTA, Piezas, guarda, lee
from fachadas_fotos import edificios
from grafitis import SIRVE, TRECHOS
from mundo import Escena, hojas, une

OJO, FONDO = 1.35, .22
EGIPTO = 11866, 11902   # alli el muro sube en rampa y se cierra siguiendo su borde


def principal(vias):
    P, F, I, N, nom, _ = edificios()
    E, Z, puestas = Escena(P, F), Piezas(hojas()), 0
    es_muro = np.isin(nom, list(SIRVE) + ['concreto'])
    el = np.radians(np.arange(-3, 50, .3))
    for v, lado, a, b, *_ in TRECHOS + [('N', 'D', 556, 606)]:
        if v not in vias or a == EGIPTO[0]:
            continue
        V = np.array(vias[v])
        S = np.arange(a, b, 1.)
        x, y, z = (np.interp(S, V[:, 0], V[:, k]) for k in (1, 2, 3))
        h = np.interp(S, V[:, 0], np.unwrap(V[:, 4])) + (np.pi / 2 if lado == 'D' else -np.pi / 2)
        hacia = np.c_[np.sin(h), np.zeros(len(S)), -np.cos(h)]
        D = (hacia[:, None] * np.cos(el)[None, :, None] + np.array([0, 1., 0]) * np.sin(el)[None, :, None]).reshape(-1, 3)
        O = np.repeat(np.c_[x, y + OJO, z], len(el), 0)
        i, t = E.rayo(O, D)
        n = np.cross(P[F[i, 1]] - P[F[i, 0]], P[F[i, 2]] - P[F[i, 0]])
        reves = ((n * D).sum(1) > 0) & (i >= 0) & np.array([N[m][2] == 'suelo' for m in I[i, 0]])
        muro = ((i >= 0) & es_muro[i] & (t < 22)).reshape(len(S), -1)
        t, bien = t.reshape(len(S), -1), ((i >= 0) & ~reves).reshape(len(S), -1)
        baja, sube, sitio = (np.full(len(S), np.nan) for _ in range(3))
        for k in range(len(S)):
            m = np.flatnonzero(muro[k])
            if not len(m) or m[-1] + 2 >= len(el):
                continue
            j = m[-1]
            sigue = np.flatnonzero(bien[k, j + 1:])
            if not len(sigue) or sigue[0] * .3 > 6:   # arriba no hay terreno: es cielo de verdad
                continue
            d, arriba = t[k, j] * np.cos(el[j]), j + 1 + sigue[0]
            if not sigue[0] and t[k, arriba] * np.cos(el[arriba]) < d + .5:   # el terreno llega hasta el muro
                continue
            sitio[k] = d + FONDO
            baja[k], sube[k] = y[k] + OJO + d * np.tan(el[j]) - .25, y[k] + OJO + max((d + FONDO) * np.tan(el[arriba]) + .08, d * np.tan(el[j]) + .3)
        bueno = np.flatnonzero(np.isfinite(sitio))
        for m, w in zip(bueno, bueno[1:]):   # saltos cortos
            if 1 < w - m <= 6 and abs(baja[m] - baja[w]) < .25 * (w - m):
                for A in (sitio, baja, sube):
                    A[m:w + 1] = np.linspace(A[m], A[w], w - m + 1)
        for k in range(len(S) - 1):
            c = [k, k + 1]
            if not np.isfinite(sitio[c]).all() or abs(np.diff(sitio[c])[0]) > .8 or abs(np.diff(baja[c])[0]) > .5:
                continue
            p = [np.array([x[o], 0, z[o]]) + hacia[o] * sitio[r] for o, r in zip((k, k + 1), c)]
            alto = lambda w, r: p[w] + np.array([0, r, 0])
            u = S[k] / 6
            for lado_ in (-1, 1):   # cara y dorso
                Z.cara([alto(0, baja[c[0]]), alto(1, baja[c[1]]), alto(1, sube[c[1]]), alto(0, sube[c[0]])],
                       [[u, 0], [u + 1 / 6, 0], [u + 1 / 6, .15], [u, .15]], hacia[k] * lado_, 'bosque', 'medio')
            tapa = [p[w] + np.array([0, baja[c[w]] + .27, 0]) for w in (0, 1)]
            ancho = hacia[[k, k + 1]] * (FONDO + .06)   # y un remate sobre el muro, que estaba abierto por arriba
            Z.cara([tapa[0] - ancho[0], tapa[1] - ancho[1], tapa[1] + ancho[1], tapa[0] + ancho[0]],
                   [[u, 0], [u + .25, 0], [u + .25, .12], [u, .12]], [0, 1, 0], 'concreto', 'medio')
            Z.cara([tapa[0] - ancho[0] - [0, .09, 0], tapa[1] - ancho[1] - [0, .09, 0], tapa[1] - ancho[1], tapa[0] - ancho[0]],
                   [[u, 0], [u + .25, 0], [u + .25, .03], [u, .03]], -hacia[k], 'concreto', 'medio')
            puestas += 1
    # Egipto
    V = np.array(vias['S'])
    q = np.flatnonzero(np.isin(nom, ['graf_muro']))
    pts = P[F[q]].reshape(-1, 3)
    d, k = cKDTree(V[:, [1, 3]]).query(pts[:, [0, 2]])
    g = np.c_[np.sin(V[k, 4] - np.pi / 2), np.zeros(len(k)), -np.cos(V[k, 4] - np.pi / 2)]   # hacia la izquierda
    izq = ((pts - V[k, 1:4]) * g).sum(1)
    s = V[k, 0] + (pts[:, 0] - V[k, 1]) * np.sin(V[k, 4]) - (pts[:, 2] - V[k, 3]) * np.cos(V[k, 4])
    en = (s > EGIPTO[0]) & (s < EGIPTO[1]) & (izq > 3) & (izq < 6.5)
    borde = {}
    for w in np.flatnonzero(en):
        c = round(float(s[w]) * 2)
        if c not in borde or pts[w, 1] > pts[borde[c], 1]:
            borde[c] = w
    L = [borde[c] for c in sorted(borde)]
    for m, w in zip(L, L[1:]):
        A, B = (pts[o] + g[o] * FONDO for o in (m, w))
        if abs(A[1] - B[1]) > 1.6 or np.linalg.norm(A - B) > 6:
            continue
        for lado_ in (-1, 1):
            Z.cara([A - [0, .4, 0], B - [0, .4, 0], B + [0, .45, 0], A + [0, .45, 0]], [[0, 0], [.4, 0], [.4, .15], [0, .15]], g[m] * lado_, 'bosque', 'medio')
        puestas += 1
    for banda, mallas in Z.mallas().items():
        guarda(PISTA / f'{banda}.bin', une(lee(PISTA / f'{banda}.bin'), mallas))
    print('metros de rendija cerrados', puestas)


if __name__ == '__main__':
    principal(json.loads(pathlib.Path(sys.argv[1]).read_text()))
