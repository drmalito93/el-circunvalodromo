"""Junta lo que rehace filo.py con lo que ya habia en los cerros. filo.py parte del mapa de Assetto Corsa y borra las
rondas de realismo (REALISMO.md) de todas las vias. Aqui solo entra lo nuevo a menos de 110 m de las vias que cambiaron;
lo demas queda igual a como estaba.

Uso: compone_cerros.py nuevo viejo salida vias.json [VIA,VIA...]
  nuevo   losas recien hechas por filo.py, ya con las rondas corridas encima (ronda, volumen, grafitis, dorso)
  viejo   losas de main
  salida  public/circunvalar/cerros del juego
Despues van filo.py --solo=cortes,bocas y filo.mjs.
"""
import gzip
import json
import pathlib
import sys

import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree

from bordes import guarda, lee
from mundo import une

NUEVO, VIEJO, SALIDA = map(pathlib.Path, sys.argv[1:4])
VIAS = (sys.argv[5] if len(sys.argv) > 5 else 'CAL,ROO').split(',')
RADIO = 110
ejes = json.loads(pathlib.Path(sys.argv[4]).read_text())
K = cKDTree(np.vstack([np.array(ejes[v])[:, [1, 3]] for v in VIAS]))
lejos = lambda x, z: K.query(np.c_[x, z])[0]


def piezas(m):
    """Numero de pieza de cada triangulo: las que comparten un vertice en el mismo punto van juntas."""
    _, q = np.unique(np.round(m['p'], 2), axis=0, return_inverse=True)
    f = q.ravel()[m['f']]
    n = f.max() + 1
    a = coo_matrix((np.ones(2 * len(f)), (np.r_[f[:, 0], f[:, 1]], np.r_[f[:, 1], f[:, 2]])), (n, n))
    return np.unique(connected_components(a, False)[1][f[:, 0]], return_inverse=True)[1]


def escoge(m, dentro):
    d = lejos(m['p'][:, 0], m['p'][:, 2])
    e = d[m['f']]
    if m['t'] == 'suelo':   # el suelo se monta un poco en el borde, para que no quede rendija
        return (e.min(1) < RADIO) if dentro else (e.max(1) >= RADIO), d
    c, k = m['p'][m['f']].mean(1), piezas(m)
    n = np.bincount(k)
    x, z = (np.bincount(k, c[:, i]) / n for i in (0, 2))
    grande = np.maximum(*(np.bincount(k, c[:, i] ** 2) / n - v ** 2 for i, v in ((0, x), (2, z)))) > 40 ** 2
    cerca = np.where(grande[k], lejos(c[:, 0], c[:, 2]) < RADIO, (lejos(x, z) < RADIO)[k])   # las barandas largas si se parten
    return cerca == dentro, d


cuenta = dict(nuevo=0, viejo=0)
for nombre in sorted({p.name for c in (NUEVO, VIEJO) for p in c.glob('z-*.bin')}):
    partes = {}
    for carpeta, dentro in ((VIEJO, False), (NUEVO, True)):
        partes[dentro] = []
        for m in lee(carpeta / nombre) if (carpeta / nombre).exists() else []:
            m['f'] = m['f'][(m['f'][:, 0] != m['f'][:, 1]) | (m['f'][:, 1] != m['f'][:, 2])]   # lo que las rondas aplastaron
            if not len(m['f']):
                continue
            si, d = escoge(m, dentro)
            if dentro and m['t'] == 'suelo':
                m['p'][:, 1] -= np.where(d > RADIO, .03, 0)
            m['f'] = m['f'][si]
            if len(m['f']):
                usa, f = np.unique(m['f'], return_inverse=True)
                m['f'] = f.reshape(-1, 3)
                for c in ('p', 'n', 'uv', 'l'):
                    m[c] = m[c][usa]
                m['o'] = np.arange(len(m['f']))
                partes[dentro].append(m)
        cuenta['nuevo' if dentro else 'viejo'] += sum(len(m['f']) for m in partes[dentro])
    if not partes[True]:   # nada nuevo aqui: el archivo queda identico
        (SALIDA / nombre).write_bytes((VIEJO / nombre).read_bytes())
    else:
        todas = une(partes[False], partes[True])
        for m in todas:
            m['o'] = np.arange(len(m['f']))
        guarda(SALIDA / nombre, todas)
print(cuenta)
for nombre, col, esc in (('choques.bin', 8, 100), ('arboles.bin', 6, 10), ('frailejones.bin', 6, 100)):
    T = []
    for carpeta, dentro in ((VIEJO, False), (NUEVO, True)):
        t = np.frombuffer(gzip.decompress((carpeta / nombre).read_bytes()), '<i4').reshape(col, -1).T
        # los muros y barandas van por el centro del trozo; los postes y arboles, por su sitio
        muro = t[:, 6] != 3 if col == 8 else np.zeros(len(t), bool)
        x, z = (np.where(muro, (t[:, i] + t[:, i + 2]) / 2, t[:, i]) / esc for i in (0, 1))
        T.append(t[(lejos(x, z) < RADIO) == dentro])
    print(nombre, 'viejos', len(T[0]), 'nuevos', len(T[1]))
    (SALIDA / nombre).write_bytes(gzip.compress(np.vstack(T).astype('<i4').T.tobytes(), 9, mtime=0))
