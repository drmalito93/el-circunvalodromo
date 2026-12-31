"""Orillas de pasto que en el juego eran monte.

Uso, desde codigo/ y una sola vez:
  python3 tools/circunvalar/orillas.py vias.json corte
TABLA sale de 575 fotos, una cada 40 m por calzada: en cada una se proyectan puntos del suelo a 1 a 9 m del borde y se mira
hasta donde siguen siendo pasto. Despues se reviso cada foto a ojo. Las caras de 'bosque' que caen ahi pasan a 'pasto' y las
matas se encogen. Ninguna pieza se mueve ni cambia de numero.
"""
import collections
import pathlib
import sys

import numpy as np
from scipy.ndimage import gaussian_filter1d

import ronda
from bordes import guarda, lee
from mundo import archivos, hojas

# calzada, desde, hasta, lado, metros de pasto desde el borde
TABLA = [
    ('S', 6910, 6965, 'D', 6), ('S', 6955, 6995, 'I', 6), ('S', 7035, 7080, 'D', 4.5), ('S', 7465, 7515, 'I', 6),
    ('S', 7955, 8005, 'D', 3), ('S', 7975, 8060, 'I', 9), ('S', 8065, 8300, 'D', 9), ('S', 8745, 8790, 'I', 5),
    ('S', 8745, 8865, 'D', 5.5), ('S', 9075, 9125, 'D', 3.5), ('S', 9495, 9645, 'D', 8), ('S', 9670, 9730, 'D', 7),
    ('S', 10105, 10165, 'D', 5.5), ('S', 10820, 10925, 'D', 3.2), ('S', 11065, 11115, 'I', 5), ('S', 11425, 11485, 'I', 5),
    ('N', 185, 330, 'D', 9), ('N', 795, 835, 'D', 2.2), ('N', 1745, 1845, 'I', 3.5), ('N', 1840, 1930, 'D', 8),
    ('N', 3750, 3835, 'I', 5.5), ('N', 4185, 4255, 'D', 6), ('N', 4185, 4265, 'I', 5), ('N', 4700, 4765, 'D', 8),
    ('N', 4695, 4805, 'I', 8), ('N', 4915, 4945, 'D', 1.8), ('N', 5265, 5315, 'D', 4.5),
]


def zonas(A, azar):
    """Por calzada y lado, hasta que distancia del eje llega el pasto en cada metro. El filo ondula y muere hacia las puntas."""
    Z = {}
    for w, a, b, lado, hondo in TABLA:
        v = A.V[w]
        i = np.flatnonzero((v.s >= a) & (v.s <= b))
        borde = v.borde[lado][i]
        borde = np.where(np.isfinite(borde), borde, np.nanmedian(borde))
        onda = gaussian_filter1d(azar.normal(size=len(i) + 40), 3)[20:-20] * 3.2
        punta = np.clip(np.minimum(v.s[i] - a, b - v.s[i]) / 10, 0, 1) ** .5
        Z.setdefault((w, lado), np.zeros(len(v.s)))[i] = np.maximum(Z.get((w, lado), np.zeros(len(v.s)))[i],
                                                                  borde + hondo * punta * np.clip(1 + .22 * onda, .65, 1.35))
    return Z


def dentro(A, Z, x, z):
    si = np.zeros(len(x), bool)
    for (w, lado), tope in Z.items():
        s, q, i = A.V[w].lugar(x, z)
        d = q if lado == 'D' else -q
        si |= np.isfinite(s) & (d > 1) & (d < tope[i])
    return si


def principal(vias, corte):
    A = ronda.Avenida(vias, corte, pathlib.Path(__file__).parent / 'datos/avenida.json')
    Z, R, cuenta = zonas(A, np.random.default_rng(31)), hojas()['a'], collections.Counter()
    monte, pasto = R.index('bosque'), R.index('pasto')
    for ruta in archivos():
        mallas, toca = lee(ruta), False
        for m in mallas:
            if m['k'] != 'a' or m['t'] != 'suelo':
                continue
            es = np.flatnonzero(m['l'][m['f'][:, 0]] == monte)
            if not len(es):
                continue
            c = m['p'][m['f'][es]].mean(1)
            es = es[dentro(A, Z, c[:, 0], c[:, 2])]
            if not len(es):
                continue
            # Las puntas se comparten con el monte de al lado: el pasto lleva las suyas.
            i, vuelta = np.unique(m['f'][es], return_inverse=True)
            n, m['f'] = len(m['p']), m['f'].copy()
            m['f'][es] = n + vuelta.reshape(-1, 3)
            for k in 'pn':
                m[k] = np.concatenate([m[k], m[k][i]])
            m['uv'] = np.concatenate([m['uv'], m['uv'][i]])
            m['l'] = np.concatenate([m['l'], np.full(len(i), pasto, m['l'].dtype)])
            cuenta['caras de monte a pasto'] += len(es)
            toca = True
        if toca:
            guarda(ruta, mallas)
    T = ronda.lee_tabla(A, 'arboles.bin', 6)
    w = (T[:, 5] >= 32) & (T[:, 3] > 1) & dentro(A, Z, T[:, 0] / 10, T[:, 1] / 10)
    T[w, 3:5] = 1
    cuenta['matas encogidas'] = int(w.sum())
    ronda.deja(A, 'arboles.bin', T, np.ones(len(T), bool))
    print(dict(cuenta))


if __name__ == '__main__':
    principal(*sys.argv[1:3])
