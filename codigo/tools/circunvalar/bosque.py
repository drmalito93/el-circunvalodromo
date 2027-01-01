"""Bosque cerrado detras de la baranda occidental, entre S 7785 y 7905: en las fotos tapa la ciudad.

Uso, desde codigo/ y una sola vez:
  python3 tools/circunvalar/bosque.py vias.json
Los arboles van al final de la tabla, porque la forma de cada uno depende de su numero, con 64 sumado a la clase
para que tengan su propia suerte y no cambien los demas. El suelo cae detras de la baranda,
asi que el alto se mide desde la calzada: la copa llega a donde llega en la foto.
"""
import collections
import json
import sys

import numpy as np
from scipy.spatial import cKDTree

import ronda
from bordes import lee
from mundo import Escena, archivos, hojas

DE, A = 7785, 7905
# metros desde el borde de la calzada, separacion, alto sobre la calzada, ancho por alto, clases
FILAS = [(3.9, 1.7, (1.2, 2.3), 1.4, [33]), (6.9, 2.8, (3.2, 5.2), 1.1, [12, 13, 14, 15]), (9.5, 3.4, (6.5, 9), .8, [0, 1, 4, 6]),
         (13.5, 4, (8, 11), .8, [0, 1, 2, 3, 5]), (18.5, 5, (8, 12), .75, [1, 2, 4, 7])]


def principal(vias):
    g, R, cuenta = np.random.default_rng(7826), hojas(True), collections.Counter()
    V = np.array(json.load(open(vias))['S'])
    V = V[(V[:, 0] > DE - 20) & (V[:, 0] < A + 20)]
    P = {'suelo': [], 'medio': []}
    nombres = []
    for f in archivos():
        for m in lee(f):
            if m['t'] not in P or m['k'] not in 'ab':
                continue
            t = m['p'][m['f']]
            c = t.mean(1)
            k = (abs(c[:, 0] - V[:, 1].mean()) < 160) & (abs(c[:, 2] - V[:, 3].mean()) < 160)
            P[m['t']].append(t[k].reshape(-1, 3))
            if m['t'] == 'suelo':
                nombres += [R[m['k']][i] for i in m['l'][m['f'][k][:, 0]]]
    E = {k: Escena(np.vstack(p), np.arange(sum(map(len, p))).reshape(-1, 3)) for k, p in P.items()}
    T = type('T', (), {'cerros': False})
    G = ronda.lee_tabla(T, 'arboles.bin', 6)
    viejos = cKDTree(G[(G[:, 3] > 60) & (G[:, 5] < 32)][:, :2] / 10)
    nuevos = []
    for q, paso, alto, ancho, clases in FILAS:
        for s in np.arange(DE, A, paso):
            i = np.abs(V[:, 0] - s - g.uniform(-.5, .5) * paso * .6).argmin()
            d = V[min(i + 1, len(V) - 1)] - V[i - 1]
            u = np.array([d[1], d[3]]) / np.hypot(d[1], d[3])
            lejos = V[i, 6] + q + g.uniform(-.6, .9) * min(1.5, paso * .4)
            x, z = V[i, 1] - u[1] * lejos, V[i, 3] + u[0] * lejos
            y = V[i, 2]
            f, t = E['suelo'].rayo(np.array([[x + .003, y + 12, z + .004]]), np.array([[0, -1., 0]]))
            a, _ = E['medio'].rayo(np.array([[x, y + 25, z]]), np.array([[0, -1., 0]]))
            pie = y + 12 - t[0]
            if f[0] < 0 or a[0] >= 0 and f[0] >= 0 and y + 25 - _[0] > pie + .5 or nombres[f[0]] not in ('pasto', 'bosque', 'prado', 'tierra', 'monte', 'hojarasca'):
                cuenta['sin sitio'] += 1
                continue
            if q > 5 and viejos.query([x, z])[0] < 1.8:
                continue
            h = max(1.4, g.uniform(*alto) + min(6, y - pie))
            nuevos.append((x * 10, z * 10, (pie - 2000) * 20, h * 20, h * ancho * g.uniform(.85, 1.15) * 20, 64 + g.choice(clases)))
            cuenta[q] += 1
    ronda.deja(T, 'arboles.bin', np.vstack([G, np.round(nuevos).astype(G.dtype)]), np.ones(len(G) + len(nuevos), bool))
    print(dict(cuenta), len(nuevos))


if __name__ == '__main__':
    principal(sys.argv[1])
