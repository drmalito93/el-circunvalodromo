"""Fachadas corrientes, muros y setos de la Septima, como en las fotos. No toca los edificios de septima_hitos.py.

Uso, una sola vez y despues de septima_hitos.py:  python3 tools/circunvalar/norte/septima_calle.py
Lee datos/septima_calle.json. `fachadas`: centro de cada edificio y su fachada. Los 262 mas visibles se clasificaron a ojo con su recorte en la foto, 659
salen del color medido en las fotos y los demas repiten las proporciones de sus vecinos. `c:` es una casa (color + local, si el primer piso es comercio).
`muros`: centro de cada muro o seto y que hay alli de verdad: `muro`, `seto`, `reja` o `quita`. Lo que las fotos no dejan ver queda como estaba.
Lo quitado queda aplastado en su puesto y lo nuevo va al final. Las tablas salen de fotos de Mapillary (CC BY-SA 4.0).
"""
import collections
import gzip
import json
import pathlib
import sys

import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree

AQUI = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parent))
from bordes import RAIZ, guarda, lee  # noqa: E402
from mundo import hojas, une  # noqa: E402

SEPT = RAIZ / 'public/circunvalar/septima'
MUROS = ('seto', 'ladrillo', 'piedra', 'lad_osc', 'lad_ocr', 'i_cal', 'lad_claro', 'i_rbeige', 'muro_graf', 'reja_negra')


def grupos(P, F):
    """Los triangulos que comparten esquinas son una sola pieza."""
    _, w = np.unique(np.round(P * 20).astype(int), axis=0, return_inverse=True)
    g = w.ravel()[F]
    n = g.max() + 1
    _, e = connected_components(coo_matrix((np.ones(2 * len(g)), (g[:, [0, 0]].T.ravel(), g[:, [1, 2]].T.ravel())), (n, n)), False)
    return np.unique(e[g[:, 0]], return_inverse=True)[1]


def tramos(T):
    """Los pasos de un muro, vistos desde arriba: esquinas a y b, y alturas."""
    out, hechos = [], []
    for t in T:
        q = np.unique(np.round(t[:, [0, 2]], 2), axis=0)
        if len(q) < 2:
            continue
        a, b = q[0], q[-1]
        if np.hypot(*(b - a)) < .9 or np.ptp(t[:, 1]) < .3 or any(np.hypot(*((a + b) / 2 - m)) < 1.1 for m in hechos):
            continue
        hechos.append((a + b) / 2)
        baja = [t[np.hypot(*(t[:, [0, 2]] - p).T) < .05, 1].min() for p in (a, b)]
        out.append((a, b, *baja))
    return out


def malla(t, k, quads, capa):
    p, n, uv = [], [], []
    for v, nn, u in quads:
        v = np.array(v, float)
        if np.cross(v[1] - v[0], v[2] - v[0]) @ np.array(nn) < 0:
            v, u = v[::-1], u[::-1]
        p.append(v)
        n.append(np.tile(np.round(np.array(nn) * 127), (4, 1)))
        uv.append(u)
    i = np.arange(len(p))[:, None] * 4
    uv = np.vstack(uv).astype(float)
    return dict(t=t, k=k, r=None, p=np.vstack(p), n=np.vstack(n).astype(int), uv=uv - np.floor(uv.min(0)), l=np.full(4 * len(p), capa),
                f=np.hstack([i, i + 1, i + 2, i, i + 2, i + 3]).reshape(-1, 3))


def levanta(R, que, L):
    """Muro, seto o reja sobre los tramos L."""
    Q = collections.defaultdict(list)
    for a, b, ya, yb in L:
        largo = np.hypot(*(b - a))
        u = (b - a) / largo
        n = np.array([u[1], -u[0]])
        s = (a @ u, a @ u + largo)
        ladrillo = (int(a[0] // 60) * 7 + int(a[1] // 60) * 13) % 4 > 0
        gr, alto, k, capa, rep = {'muro': (.12, 2.1, 'a', 'ladrillo' if ladrillo else 'piedra', 4.), 'seto': (.42, 1.7, 'a', 'seto', 2.),
                                  'reja': (0, .45, 'a', 'ladrillo', 4.)}[que]
        gr = gr or .12
        cap = R[k].index(capa)
        tapa = 'seto' if que == 'seto' else 'concreto'
        for o in (1, -1):
            A, B = a + n * gr * o, b + n * gr * o
            Q['medio', k, cap].append(([[A[0], ya, A[1]], [B[0], yb, B[1]], [B[0], yb + .4 + alto, B[1]], [A[0], ya + .4 + alto, A[1]]], [n[0] * o, 0, n[1] * o],
                                       np.array([[s[0] / rep, alto / rep], [s[1] / rep, alto / rep], [s[1] / rep, 0], [s[0] / rep, 0]])))
        for p, y, o in ((a, ya, -1), (b, yb, 1)):
            A, B = p + n * gr, p - n * gr
            Q['medio', k, cap].append(([[A[0], y, A[1]], [B[0], y, B[1]], [B[0], y + .4 + alto, B[1]], [A[0], y + .4 + alto, A[1]]], [u[0] * o, 0, u[1] * o],
                                       np.array([[0, alto / rep], [2 * gr / rep, alto / rep], [2 * gr / rep, 0], [0, 0]])))
        g = gr + (.03 if que != 'seto' else 0)
        A, B, C, D = a + n * g, b + n * g, b - n * g, a - n * g
        kt = 'a' if tapa == 'seto' else 'b'
        Q['medio', kt, R[kt].index(tapa)].append(([[A[0], ya + .41 + alto, A[1]], [B[0], yb + .41 + alto, B[1]], [C[0], yb + .41 + alto, C[1]], [D[0], ya + .41 + alto, D[1]]],
                                                  [0, 1, 0], np.array([[s[0] / 2, .4], [s[1] / 2, .4], [s[1] / 2, 0], [s[0] / 2, 0]])))
        if que == 'reja':
            y0 = .4 + alto
            Q['cerca', 'c', R['c'].index('reja_negra')].append(([[a[0], ya + y0, a[1]], [b[0], yb + y0, b[1]], [b[0], yb + y0 + 1.8, b[1]], [a[0], ya + y0 + 1.8, a[1]]],
                                                                [n[0], 0, n[1]], np.array([[s[0] / 2, .99], [s[1] / 2, .99], [s[1] / 2, .01], [s[0] / 2, .01]])))
    return [malla(t, k, q, c) for (t, k, c), q in Q.items()]


def principal():
    D, R, cuenta = json.loads((AQUI / 'datos/septima_calle.json').read_text()), hojas(True), collections.Counter()
    fa, mu = cKDTree([f[:3] for f in D['fachadas']]), cKDTree([f[:3] for f in D['muros']])
    es = {k: np.array([n.startswith('f_') or n == 'panete' for n in R[k]]) for k in 'ab'}
    es['c'] = np.zeros(len(R['c']), bool)
    mur = {k: np.isin(R[k], MUROS) for k in 'abc'}
    fuera = []
    for f in sorted(SEPT.glob('z-*_*.bin')):
        mallas = lee(f)
        J = [(i, m) for i, m in enumerate(mallas) if m['t'] != 'suelo' and m['k'] in 'abc']
        if not J:
            continue
        o = np.cumsum([0] + [len(m['p']) for _, m in J])
        P, L = np.vstack([m['p'] for _, m in J]), np.concatenate([m['l'] for _, m in J])
        F = np.vstack([m['f'] + a for (_, m), a in zip(J, o)])
        de = np.concatenate([np.full(len(m['f']), j) for j, (_, m) in enumerate(J)])
        capa, hoja, medio = L[F[:, 0]], np.array([m['k'] for _, m in J])[de], np.array([m['t'] == 'medio' for _, m in J])[de]
        casa, muro = np.zeros(len(F), bool), np.zeros(len(F), bool)
        for k in 'abc':
            q = hoja == k
            casa[q], muro[q] = es[k][capa[q]] & medio[q], mur[k][capa[q]]
        muere, nuevas, sobre = np.zeros(len(F), bool), [], []
        for que, arbol, filas in ((casa, fa, D['fachadas']), (muro, mu, D['muros'])):
            t = np.flatnonzero(que)
            if not len(t):
                continue
            g = grupos(P, F[t])
            orden = np.argsort(g, kind='stable')
            por = collections.defaultdict(list)
            for v in np.split(t[orden], np.flatnonzero(np.diff(g[orden])) + 1):
                d, i = arbol.query(P[F[v]].reshape(-1, 3).mean(0))
                if d > .6:
                    continue
                c = filas[i][3]
                if que is casa:
                    cuenta['fachadas'] += 1
                    nom = np.array(R['b'])[capa[v]]
                    if c.startswith('c:'):
                        color, _, local = c[2:].partition('+')
                        for piso in '01':
                            alta = np.char.endswith(nom.astype(str), piso) & np.char.startswith(nom.astype(str), 'f_casa')
                            n = {'com': 'f_pb_comercio', 'local': 'f_pb_local'}.get(local) if piso == '0' and local else f'f_casa_{color}{piso}'
                            L[F[v[alta]]] = R['b'].index(n)
                    else:
                        alta = np.char.startswith(nom.astype(str), 'f_') & ~np.char.startswith(nom.astype(str), 'f_pb') & ~np.char.startswith(nom.astype(str), 'f_casa')
                        L[F[v[alta]]] = R['b'].index('f_' + c if 'f_' + c in R['b'] else 'f_med_' + c)
                        baja = np.isin(nom, ['f_pb_osc', 'f_pb_ocr', 'f_pb_bla', 'f_pb_con', 'f_pb_torre'])
                        L[F[v[baja]]] = R['b'].index('f_pb_vidrio' if c in ('vidrio', 'kW') else 'f_pb_torre' if c[-1] == 'L' else 'f_pb_osc' if c[-1] == 'O'
                                                     else 'f_pb_con' if c in ('gris', 'con_b', 'con_p', 'fG') else 'f_pb_ocr' if c[-1] == 'A' or c[:3] == 'ocr' else 'f_pb_bla')
                else:
                    cuenta[c] += 1
                    muere[v] = True
                    sobre.append(P[F[v]].reshape(-1, 3))
                    por[c].append(P[F[v]])
                    if c == 'quita':
                        fuera.append(P[F[v]].mean(1))
            for c, T in por.items():
                L_ = tramos(np.vstack(T)) if c != 'quita' else []
                cuenta['tramos ' + c] += len(L_)
                if L_:
                    nuevas += levanta(R, c, L_)
        if sobre:   # la tapa de concreto de lo que se quito
            k = cKDTree(np.vstack(sobre))
            q = np.flatnonzero(medio & (hoja == 'b') & (capa == R['b'].index('concreto')))
            d = k.query(P[F[q]].reshape(-1, 3))[0].reshape(-1, 3)
            q = q[(d < .3).all(1)]
            muere[q] = True
            cuenta['tapas'] += len(q)
        for j, (i, m) in enumerate(J):
            m['l'] = L[o[j]:o[j + 1]]
            m['f'] = m['f'].copy()
            x = muere[de == j]
            m['f'][x] = m['f'][x][:, :1]
        guarda(f, une(mallas, nuevas) if nuevas else mallas)
    T = np.frombuffer(gzip.decompress((SEPT / 'choques.bin').read_bytes()), '<i4').reshape(8, -1).T.copy()
    k = cKDTree(np.vstack(fuera)[:, [0, 2]])
    q = (k.query((T[:, :2] + T[:, 2:4]) / 200)[0] < .8) & (T[:, 6] == 0) & (T[:, 5] - T[:, 4] < 420)
    T[q, 2:4], T[q, 4:6] = T[q, :2], 0
    cuenta['choques'] = int(q.sum())
    (SEPT / 'choques.bin').write_bytes(gzip.compress(T.astype('<i4').T.tobytes(), 9, mtime=0))
    print(dict(cuenta))


if __name__ == '__main__':
    principal()
