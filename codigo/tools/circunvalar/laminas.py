"""Dos arreglos del costado de la calzada norte-sur que salieron de comparar 53 fotos.

Uso, desde codigo/ y una sola vez:
  python3 tools/circunvalar/laminas.py vias.json
- S 5310 a 5515, occidente: entre los machones de ladrillo hay lamina gris cerrada, no una reja blanca.
- S 2880 a 3050 y 4110 a 4740, oriente: las barreras amarillas y negras de la calzada de arriba estan pintadas solo por su lado;
  desde abajo se ve el respaldo de concreto.
Los triangulos viejos se aplastan en su sitio y los nuevos van al final de su archivo, para no cambiar el numero de nadie.
"""
import collections
import json
import sys

import numpy as np
from scipy.spatial import cKDTree

from bordes import Piezas, guarda, lee
from mundo import archivos, hojas, une

LAMINA = (5310, 5515)
RESPALDO = [(2880, 3050), (4110, 4740)]


def principal(vias):
    R, cuenta = hojas(), collections.Counter()
    v = np.array(json.load(open(vias))['S'])
    arbol, rumbo = cKDTree(v[:, [1, 3]]), np.stack([np.gradient(v[:, 1]), np.gradient(v[:, 3])], 1)
    rumbo /= np.linalg.norm(rumbo, axis=1)[:, None]
    blanco, franjas, bruto = R['c'].index('panel_blanco'), R['a'].index('amarillo_negro'), R['a'].index('concreto_muro')
    for ruta in archivos():
        mallas, Z, toca = lee(ruta), Piezas(R), False
        for m in mallas:
            que = {'c': blanco, 'a': franjas}.get(m['k'])
            if que is None or m['t'] == 'suelo':
                continue
            k = np.flatnonzero(m['l'][m['f'][:, 0]] == que)
            if not len(k):
                continue
            T = m['p'][m['f'][k]].astype(float)
            c = T.mean(1)
            d, i = arbol.query(c[:, [0, 2]])
            s, u = v[i, 0], rumbo[i]
            q = -(c[:, 0] - v[i, 1]) * u[:, 1] + (c[:, 2] - v[i, 3]) * u[:, 0]
            if que == blanco:
                w = (s > LAMINA[0]) & (s < LAMINA[1]) & (q > 4) & (q < 9)
                for t in T[w]:
                    n = np.cross(t[1] - t[0], t[2] - t[0])
                    if np.linalg.norm(n) < 1e-6:
                        continue
                    n /= np.linalg.norm(n)
                    largo = (t[:, [0, 2]] - t[0, [0, 2]]) @ [n[2], -n[0]]
                    uv = np.c_[largo / 2.6 + t[0, 0] % 1, (t[:, 1] - v[0, 2]) / 2.6]
                    cuenta['lamina'] += 1
                    for lado in (1, -1):
                        Z.cara(np.vstack([t, t[2:]]), np.vstack([uv, uv[2:]]), n * lado, 'i_qgran', 'medio')
                if w.any():
                    f = m['f'][k[w]]
                    m['f'][k[w]] = f[:, :1]
                    toca = True
            else:
                n = np.cross(T[:, 1] - T[:, 0], T[:, 2] - T[:, 0])
                hacia = (n[:, 0] * -u[:, 1] + n[:, 2] * u[:, 0]) / np.maximum(np.linalg.norm(n, axis=1), 1e-9)
                w = np.any([(s > a) & (s < b) for a, b in RESPALDO], 0) & (q < -3) & (q > -16) & (c[:, 1] - v[i, 2] > 1.5) & (hacia > .3)
                if w.any():
                    # Con puntos propios: los de la barrera los comparten otras caras.
                    f, n0 = m['f'][k[w]], len(m['p'])
                    for campo in ('p', 'n', 'uv', 'l'):
                        m[campo] = np.concatenate([m[campo], m[campo][f.ravel()]])
                    m['l'][n0:] = bruto
                    m['f'][k[w]] = n0 + np.arange(f.size).reshape(f.shape)
                    cuenta['respaldo'] += int(w.sum())
                    toca = True
        if toca:
            nuevas = [m for M in Z.mallas().values() for m in M]
            guarda(ruta, une(mallas, nuevas) if nuevas else mallas)
    print(dict(cuenta))


if __name__ == '__main__':
    principal(sys.argv[1])
