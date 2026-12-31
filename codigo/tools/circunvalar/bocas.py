"""Bocacalles de la calzada sur-norte: la que tapaba una baranda, y las cebras, franjas y flechas que muestran las fotos.

Tambien vuelve solidas las barreras rojas y blancas que cierran las calles laterales: se veian, pero el carro las atravesaba.

Uso, desde codigo/ y una sola vez; despues, cercas.mjs:
  python3 tools/circunvalar/bocas.py vias.json corte
En N 7951 a 7980 las fotos muestran la entrada abierta, con franjas amarillas y una cebra. La calle ya esta cerrada mas adentro.
Lo que se quita queda aplastado en su sitio, para no cambiar el numero de nadie.
"""
import gzip
import json
import sys

import numpy as np
from scipy.spatial import cKDTree

import ronda
from bordes import guarda, lee
from demarca import CELDA, Pintor
from mundo import archivos, hojas

ABRE = (7951, 7979.7, 5.2, 6.8)
# via, metros, costados de la primera barra, cuantas, paso, grueso, sesgo (metros que avanza de un lado al otro)
BARRAS = [
    ('blanco', 'N', 7449.8, 5.2, 8.4, 5, 1.05, .5, 0),      # cebra de la bocacalle de la calle 45
    ('amarillo', 'N', 7955.5, 5.1, 9, 5, 3.4, .95, 2.2),
    ('blanco', 'N', 7964.3, 10.4, 13, 4, 1.05, .5, 0),
    ('blanco', 'N', 7205, 4.6, 5.8, 3, 3.6, 1.3, -.8),       # cuna de la entrada
]
FLECHAS = [('N', 3603.6, -2.2, 'recta', 1.15, 4.4, 0), ('N', 3603.6, 2.2, 'recta', 1.15, 4.4, 0)]


# La boca de La Calera y de Choachi, que lleva otro script: x0, x1, z0, z1
AJENA = (276, 553, -3459, -3142)


def cierres(T, piel):
    """Un choque por cada pieza de las barreras de cierre que no tienen ninguno al lado."""
    largo = T[np.hypot(T[:, 2] - T[:, 0], T[:, 3] - T[:, 1]) > 5] / 100
    t = np.linspace(0, 1, 9)[:, None, None]
    ya, vistos, nuevos = cKDTree((largo[:, :2] + (largo[:, 2:4] - largo[:, :2]) * t).reshape(-1, 2)), [], []
    for ruta in archivos():
        for m in lee(ruta):
            if m['k'] != 'a' or not len(m['f']):
                continue
            for P in m['p'][m['f'][m['l'][m['f'][:, 0]] == piel]]:
                X = P[:, [0, 2]]
                i, j = max(((0, 1), (1, 2), (0, 2)), key=lambda e: np.hypot(*(X[e[0]] - X[e[1]])))
                a, b, c = X[i], X[j], X.mean(0)
                centro = (a + b) / 2
                if np.hypot(*(a - b)) < 1 or any(np.hypot(*(centro - o)) < .7 for o in vistos) or AJENA[0] < c[0] < AJENA[1] and AJENA[2] < c[1] < AJENA[3] or ya.query(c)[0] < .8:
                    continue
                vistos.append(centro)
                nuevos.append((*a * 100, *b * 100, (P[:, 1].min() - 2000) * 100 - 40, (P[:, 1].min() - 2000) * 100 + 110, 0, 0))
    return np.round(nuevos).astype(T.dtype)


def libera(vias, desde, C):
    """Por algunas de esas calles sale una etapa de los cerros: ahi el cierre no se ve, y su choque tampoco va."""
    ejes = [np.array(L)[:, [1, 3]] for k, L in json.load(open(vias)).items() if k not in 'SN']
    cerca = np.min([cKDTree(e).query((C[:, :2] + C[:, 2:4]) / 200)[0] for e in ejes], 0)
    cortes = json.loads(gzip.decompress(ronda.CORTES.read_bytes()))
    fuera = np.flatnonzero(cerca < 9) + desde
    cortes['choques'] = sorted(set(cortes['choques']) | set(fuera.tolist()))
    ronda.CORTES.write_bytes(gzip.compress(json.dumps(cortes, separators=(',', ':')).encode(), 9, mtime=0))
    return len(fuera)


def principal(vias, corte):
    CELDA['amarillo'] = 11
    Z = Pintor(vias, corte)
    A, R = Z.K.A, hojas()
    v = A.V['N']
    for que, via, s0, q0, q1, n, paso, grueso, sesgo in BARRAS:
        t = np.linspace(0, 1, max(3, int((q1 - q0) / .7) + 1))
        for k in range(n):
            s = s0 + k * paso + sesgo * t
            S = np.stack([s - grueso / 2, s, s + grueso / 2])
            u = (k * .37) % .5
            Z.malla(que, via, S, np.tile(q0 + (q1 - q0) * t, (3, 1)), np.tile(u + t * .45, (3, 1)), np.tile(np.array([[.2], [.3], [.4]]) + u, (1, len(t))))
    for f in FLECHAS:
        Z.marca(*f)
    fuera = 0
    for ruta in archivos():
        mallas, toca = lee(ruta), False
        for m in mallas:
            if m['k'] not in 'ab' or m['t'] == 'suelo' or not len(m['f']):
                continue
            c = m['p'][m['f']].mean(1)
            s, q, i = v.lugar(c[:, 0], c[:, 2])[:3]
            bajo = m['p'][m['f']][..., 1].max(1) - v.y[i] < 1.3   # los postes de luz se quedan
            piel = m['l'][m['f'][:, 0]]
            w = (s > ABRE[0]) & (s < ABRE[1]) & (q > ABRE[2]) & (q < ABRE[3]) & bajo & np.isin(piel, [R[m['k']].index(x) for x in ('baranda', 'amarillo_negro', 'concreto') if x in R[m['k']]])
            if w.any():
                m['f'] = m['f'].copy()
                m['f'][w] = m['f'][w][:, :1]
                fuera, toca = fuera + int(w.sum()), True
        if toca:
            guarda(ruta, mallas)
    T = ronda.lee_tabla(A, 'choques.bin', 8)
    s, q = v.lugar((T[:, 0] + T[:, 2]) / 200, (T[:, 1] + T[:, 3]) / 200)[:2]
    m = (s > ABRE[0]) & (s < ABRE[1]) & (q > ABRE[2]) & (q < ABRE[3]) & (T[:, 6] == 1)
    T[m, 2:4], T[m, 4:6] = T[m, :2], 0
    C = cierres(T, R['a'].index('cierre'))
    T = np.vstack([T, C])
    ronda.deja(A, 'choques.bin', T, np.ones(len(T), bool))
    libres = libera(vias, len(T) - len(C), C)
    Z.pone()
    print(dict(Z.cuenta), 'caras de baranda', fuera, 'choques quitados', int(m.sum()), 'de cierres', len(C), 'libres en los cerros', libres)


if __name__ == '__main__':
    principal(*sys.argv[1:3])
