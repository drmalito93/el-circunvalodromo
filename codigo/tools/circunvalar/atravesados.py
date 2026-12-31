"""Triangulos grandes de la ortofoto lejana que quedaron cruzados por encima de una calzada de los cerros: los quita.

Uso, desde codigo/, se puede repetir:  python3 tools/circunvalar/atravesados.py vias.json [quita]
Sin `quita` solo los muestra. Mira cada triangulo de suelo con foto (hojas o- y l-) a menos de 3,2 m de un eje de vias.json y entre 1 y 8 m sobre la rasante
(menos de un metro es el orillo del terreno, que tapa la calzada).
Salio en la rampa de la Calle 92 (RAM 78), donde empieza la subida a Patios.
"""
import json
import sys

import numpy as np
from scipy.spatial import cKDTree

from bordes import guarda, lee
from mundo import CERROS


def principal(vias, quita=False):
    V = json.load(open(vias))
    eje = np.vstack([np.array(v)[:, 1:4] for v in V.values()])
    cual = np.concatenate([[f'{k} {r[0]:.0f}' for r in v] for k, v in V.items()])
    arbol = cKDTree(eje[:, [0, 2]])
    w = np.array([(a, b, 1 - a - b) for a in np.linspace(0, 1, 13) for b in np.linspace(0, 1, 13) if a + b <= 1])
    for ruta in sorted(CERROS.glob('z-*_*.bin')):
        mallas, toca = lee(ruta), False
        for m in mallas:
            if m['t'] != 'suelo' or not m['k'].startswith(('o-', 'l-')) or not len(m['f']):
                continue
            T = m['p'][m['f']]
            c = T.mean(1)
            k = np.flatnonzero(arbol.query(c[:, [0, 2]])[0] < np.linalg.norm(T - c[:, None], axis=2).max(1) + 3.2)
            if not len(k):
                continue
            Q = np.einsum('wk,tkc->twc', w, T[k])
            d, i = arbol.query(Q[..., [0, 2]])
            alto = Q[..., 1] - eje[i, 1]
            mal = (d < 3.2) & (alto > 1) & (alto < 8)
            for a in np.flatnonzero(mal.any(1)):
                print(ruta.name, m['k'], int(k[a]), cual[i[a, mal[a].argmax()]], 'hasta %.1f m sobre la via' % alto[a][mal[a]].max())
            if quita and mal.any():
                ok = np.ones(len(m['f']), bool)
                ok[k[mal.any(1)]] = False
                m['f'], toca = m['f'][ok], True
        if toca:
            guarda(ruta, mallas)


if __name__ == '__main__':
    principal(sys.argv[1], 'quita' in sys.argv[2:])
