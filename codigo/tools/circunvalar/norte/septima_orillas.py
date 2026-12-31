"""Orillas limpias entre el anden y el pasto de la Septima, sin picos.

Uso, una sola vez y despues de septima_obra.py:  python3 tools/circunvalar/norte/septima_orillas.py vias.json     (vias.mjs vias.json septima)
septima_obra.py escogia anden o pasto con el color de la foto aerea en el centro de cada triangulo, y salian cunas de pasto que llegaban al sardinel.
Aqui se promedia lo duro y lo verde alrededor de cada punta, mucho mas a lo largo de la via que a lo ancho, y los triangulos se parten por la mitad
de ese promedio. Las dos superficies estan a la misma altura: solo cambia el dibujo. Tambien corrige cobertura.bin, para que no crezca maleza en el anden.
"""
import gzip
import json
import pathlib
import re
import sys

import numpy as np
from scipy.spatial import cKDTree

AQUI = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parent))
from bordes import JS, PISTA, guarda, lee  # noqa: E402
from mundo import Escena, archivos, hojas, une  # noqa: E402

LARGO, ANCHO = 5., 1.1   # metros del promedio, a lo largo y a lo ancho de la via
LADO = {'anden': 2., 'prado': 4.}   # metros por dibujo


def promedio(V, S, w, duro, eje, rumbo):
    """Parte dura, de 0 a 1, alrededor de cada punto de V."""
    lejos, i = cKDTree(eje).query(V)
    c, s = np.cos(rumbo[i]), np.sin(rumbo[i])
    a = np.where(lejos < 30, ANCHO, 2.2)
    b = np.where(lejos < 30, LARGO, 2.2)
    K, h = cKDTree(S), np.zeros(len(V))
    for j in range(0, len(V), 20000):
        z = np.arange(j, min(j + 20000, len(V)))
        L = K.query_ball_point(V[z], 9.)
        t, q = np.repeat(z, [len(x) for x in L]), np.concatenate([np.array(x, int) for x in L])
        D = S[q] - V[t]
        g = w[q] * np.exp(-.5 * (((D[:, 0] * c[t] + D[:, 1] * s[t]) / a[t]) ** 2 + ((D[:, 0] * s[t] - D[:, 1] * c[t]) / b[t]) ** 2)) + 1e-12
        suma = np.bincount(t - j, g, len(z))
        h[z] = np.where(suma > 0, np.bincount(t - j, g * duro[q], len(z)) / np.maximum(suma, 1e-30), duro[K.query(V[z])[1]])
    return h


def parte(h):
    """Triangulos (en coordenadas de sus puntas) a cada lado de la mitad: [(es duro, 3x3)]."""
    d = h > .5
    if d.all() or not d.any():
        return [(bool(d[0]), np.eye(3))]
    solo = int(np.flatnonzero(d == (d.sum() == 1))[0])
    a, b, c = np.eye(3)[[solo, (solo + 1) % 3, (solo + 2) % 3]]
    corta = lambda i: (h[solo] - .5) / (h[solo] - h[(solo + i) % 3])
    p, q = a + (b - a) * corta(1), a + (c - a) * corta(2)
    return [(bool(d[solo]), np.stack([a, p, q])), (not d[solo], np.stack([p, b, c])), (not d[solo], np.stack([p, c, q]))]


def maleza(vias):
    """cobertura.bin, en cuadros de 4 m: 3 es duro y 5 es pasto. Si el anden toca un cuadro, ahi no crece nada."""
    R = hojas(True)['a']
    A, W = R.index('anden'), R.index('prado')
    T, duro = [], []
    for f in archivos('septima'):
        for m in lee(f):
            if m['t'] == 'suelo' and m['k'] == 'a':
                l = m['l'][m['f'][:, 0]]
                q = (l == A) | (l == W)
                T.append(m['p'][m['f'][q]])
                duro.append(l[q] == A)
    T, duro = np.vstack(T), np.concatenate(duro)
    E = Escena(T.reshape(-1, 3), np.arange(3 * len(T)).reshape(-1, 3))
    C = json.loads(re.search(r'export const cover=(\{.*?\})', (JS.parent / 'septima.js').read_text('utf8'))[1])
    ruta = PISTA.parent / 'septima/cobertura.bin'
    o = np.frombuffer(gzip.decompress(ruta.read_bytes()), 'u1').reshape(C['nz'], C['nx']).copy()
    c = np.round(np.c_[C['x'] - vias[:, 1], C['z'] - vias[:, 3]] / 4).astype(int)
    v = np.arange(-8, 9)
    q = np.unique((c[:, None, None] + np.stack(np.meshgrid(v, v), -1)).reshape(-1, 2), axis=0)
    q = q[(q >= 0).all(1) & (q[:, 0] < C['nx']) & (q[:, 1] < C['nz'])]
    x, z = C['x'] - (q[:, 0] + .5) * 4, C['z'] - (q[:, 1] + .5) * 4
    toca, pasto = np.zeros(len(q), bool), np.ones(len(q), bool)
    for a, b in ((0, 0), (1.4, 1.4), (1.4, -1.4), (-1.4, 1.4), (-1.4, -1.4)):
        i, _ = E.rayo(np.c_[x + a, np.full(len(q), 3500.), z + b], np.tile([0., -1, 0], (len(q), 1)))
        toca |= (i >= 0) & duro[i]
        pasto &= (i >= 0) & ~duro[i]
    antes = o[q[:, 1], q[:, 0]]
    ahora = np.where(toca, 3, np.where(pasto, 5, antes))
    o[q[:, 1], q[:, 0]] = ahora
    ruta.write_bytes(gzip.compress(o.tobytes(), 9, mtime=0))
    print('cuadros sin maleza', ((ahora == 3) & (antes != 3)).sum(), 'con pasto', ((ahora == 5) & (antes != 5)).sum())


def principal(ruta):
    R = hojas(True)['a']
    A, W = R.index('anden'), R.index('prado')
    vias = np.vstack([np.array(v) for v in json.load(open(ruta)).values()])
    T, duro, de = [], [], []
    M = {f: lee(f) for f in archivos('septima')}
    for f, mallas in M.items():
        for j, m in enumerate(mallas):
            if m['t'] != 'suelo' or m['k'] != 'a':
                continue
            l = m['l'][m['f'][:, 0]]
            q = np.flatnonzero((l == A) | (l == W))
            T.append(m['p'][m['f'][q]])
            duro.append(l[q] == A)
            de += [(f, j, x) for x in q]
    T, duro = np.vstack(T).astype(float), np.concatenate(duro)
    area = np.linalg.norm(np.cross(T[:, 1] - T[:, 0], T[:, 2] - T[:, 0]), axis=1) / 2
    B = np.array([[4, 1, 1], [1, 4, 1], [1, 1, 4], [2, 2, 2], [1, 2.5, 2.5], [2.5, 1, 2.5], [2.5, 2.5, 1]]) / 6
    S = np.einsum('bk,tkd->tbd', B, T[:, :, [0, 2]]).reshape(-1, 2)
    V, w = np.unique(np.round(T[:, :, [0, 2]].reshape(-1, 2), 2), axis=0, return_inverse=True)
    h = promedio(V, S, np.repeat(area / 7, 7), np.repeat(duro, 7).astype(float), vias[:, [1, 3]], vias[:, 4])[w.ravel()].reshape(-1, 3)
    d = h > .5
    cambia = np.flatnonzero((d != duro[:, None]).any(1) & (area > 1e-4))
    nuevas, quita = {}, {}
    for t in cambia:
        f, j, x = de[t]
        m = M[f][j]
        g = m['f'][x]
        for es, b in parte(h[t]):
            p = b @ T[t]
            lado = LADO['anden' if es else 'prado']
            c = np.floor(T[t].mean(0)[[0, 2]] / 256) * 256
            nuevas.setdefault(f, []).append((p, b @ m['n'][g], (p[:, [0, 2]] - c) / lado + np.ceil(60 / lado), A if es else W))
        quita.setdefault((f, j), []).append(x)
    for (f, j), x in quita.items():
        m = M[f][j]
        k = np.ones(len(m['f']), bool)
        k[x] = False
        u, i = np.unique(m['f'][k], return_inverse=True)
        m['f'] = i.reshape(-1, 3)
        for c in ('p', 'n', 'uv', 'l'):
            m[c] = m[c][u]
    for f, L in nuevas.items():
        p, n, uv = (np.vstack([x[i] for x in L]) for i in range(3))
        l = np.repeat([x[3] for x in L], 3)
        celda, piezas = np.floor(np.repeat([x[0].mean(0)[[0, 2]] for x in L], 3, 0) / 256).astype(int), []
        for c in np.unique(celda, axis=0):
            q = (celda == c).all(1)
            _, u, i = np.unique(np.round(np.c_[p[q], l[q]], 3), axis=0, return_index=True, return_inverse=True)
            piezas.append(dict(t='suelo', k='a', r=None, p=p[q][u], n=np.round(n[q][u]).astype(int), uv=uv[q][u], l=l[q][u], f=i.reshape(-1, 3)))
        guarda(f, une([m for m in M[f] if len(m['f'])], piezas))
    print('triangulos', len(T), 'cambiados', len(cambia), 'piezas', sum(map(len, nuevas.values())))
    maleza(vias)


if __name__ == '__main__':
    principal(sys.argv[1])
