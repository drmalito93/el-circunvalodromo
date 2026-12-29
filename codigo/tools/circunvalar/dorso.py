"""Busca superficies que se ven transparentes desde la via, y las arregla.

Uso: python3 tools/circunvalar/dorso.py vias.json [arregla] [cerros]     (vias.json: ver vias.mjs)
El juego solo pinta una cara de cada triangulo (hojas a y b). Desde las vias se lanzan rayos en todas las
direcciones, a la altura del chofer y de la camara de atras, y se anota que triangulos se ven por detras.
Una pieza que se ve casi siempre por detras esta al reves: se voltea. A una cara suelta que se ve por los dos lados se
le agrega el otro lado. Las caras nuevas van al final de su malla, para no mover la numeracion de cerros/cortes.bin.
"""
import collections
import json
import sys

import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components

from bordes import guarda, lee
from mundo import Escena, carga, hojas, una_cara

SOLO = 2   # con un solo rayo puede ser una rendija


def mira(P, F, E, simple, vias, semilla=3, n=2500):
    """Rayos por detras y por delante de cada triangulo."""
    g, atras, frente = np.random.default_rng(semilla), np.zeros(len(F), int), np.zeros(len(F), int)
    for v in vias:
        for q in vias[v]:
            c, s = np.cos(q[4]), np.sin(q[4])
            for alto, lado in ((1.1, -1.5), (2.6, 1.5)):
                az, el = g.uniform(0, 2 * np.pi, n), np.radians(g.uniform(-40, 40, n))
                D = np.c_[np.cos(el) * np.cos(az), np.sin(el), np.cos(el) * np.sin(az)]
                o = np.array([q[1] + lado * c, q[2] + alto, q[3] + lado * s])
                i, d = E.rayo(np.tile(o, (n, 1)), D)
                k = (i >= 0) & (d < 150)
                i, de_cara = i[k], (D[k] * E.n[i[k]]).sum(1)
                b = i[(de_cara > .02) & simple[i]]
                np.add.at(atras, b, 1)
                np.add.at(frente, i[de_cara < -.02], 1)
    return atras, frente


def piezas(P, F, I):
    """Numero de pieza de cada triangulo: caras de la misma malla y textura que comparten puntas."""
    _, punto = np.unique(np.round(P * 50).astype(int), axis=0, return_inverse=True)
    grupo = np.repeat(I[:, 0] * 1000 + I[:, 2], 3)
    _, k = np.unique(np.c_[punto.ravel()[F].ravel(), grupo], axis=0, return_inverse=True)
    k = k.ravel().reshape(-1, 3)
    G = coo_matrix((np.ones(2 * len(F)), (np.r_[k[:, 0], k[:, 1]], np.r_[k[:, 1], k[:, 2]])), shape=(k.max() + 1,) * 2)
    return connected_components(G, False)[1][k[:, 0]]


def principal(ruta, arregla, cerros):
    P, F, _, I, nombres = carga(cerros)
    simple, vias = una_cara(nombres, I), json.load(open(ruta))
    vias = {k: v for k, v in vias.items() if (k not in 'SN') == cerros}
    atras, frente = mira(P, F, Escena(P, F), simple, vias)
    pieza, R = piezas(P, F, I), hojas(cerros)
    A, B = np.bincount(pieza, atras), np.bincount(pieza, frente)
    reves = (A > np.maximum(B, SOLO))[pieza] & simple & (np.array([t != 'suelo' for _, _, t, _ in nombres])[I[:, 0]])
    doble = ~reves & (atras >= SOLO)
    tela = lambda m, c: R[nombres[m][3]][c] if nombres[m][3] in R else 'foto'
    cuenta = lambda q: collections.Counter(tela(m, c) for (m, _, c), w in zip(I[q], atras[q]) for _ in range(w)).most_common(9)
    print('rayos por detras', atras.sum(), 'de', atras.sum() + frente.sum())
    print('al reves:', len(np.unique(pieza[reves])), 'piezas,', reves.sum(), 'triangulos', cuenta(reves))
    print('falta el otro lado:', doble.sum(), 'triangulos', cuenta(doble))
    if not arregla:
        return
    por = collections.defaultdict(list)
    for m, (banda, j, *_) in enumerate(nombres):
        q = I[:, 0] == m
        if (reves | doble)[q].any():
            por[banda].append((j, reves[q], doble[q]))
    for banda, lista in por.items():
        mallas = lee(banda)
        for j, r, d in lista:
            m = mallas[j]
            for q, agrega in ((r, False), (d, True)):
                if not q.any():
                    continue
                # Puntas propias, con la normal hacia el otro lado.
                u, inv = np.unique(m['f'][q], return_inverse=True)
                base = len(m['p'])
                m['n'] = np.vstack([m['n'], -m['n'][u]])
                for campo in ('p', 'uv'):
                    m[campo] = np.vstack([m[campo], m[campo][u]])
                m['l'] = np.r_[m['l'], m['l'][u]]
                nuevas = inv.reshape(-1, 3)[:, ::-1] + base
                if agrega:
                    m['f'] = np.vstack([m['f'], nuevas])
                else:
                    m['f'][q] = nuevas
        guarda(banda, mallas)
        print('guardada', banda.stem)


if __name__ == '__main__':
    principal(sys.argv[1], 'arregla' in sys.argv[2:], 'cerros' in sys.argv[2:])
