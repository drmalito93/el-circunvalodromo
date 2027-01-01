"""Cercas vivas de cipres, setos recortados y tapias con teja en la via a Guasca, entre los metros 29600 y 33000, el tramo con fotos esfericas.

Uso, desde codigo/, una sola vez, al final de todo:
  python3 tools/circunvalar/norte/guasca_orillas.py vias.json && python3 tools/circunvalar/dorso.py vias.json calera arregla
Cada tramo sale de una foto cada 100 m. De donde a donde va es aproximado a unos 20 m, y los altos se midieron a ojo contra los postes.
Los cipreses son la clase 127 de arboles.bin: copa cerrada hasta el piso (src/circunvalar/scene.js). Se saltan casas, entradas y cruces.
"""
import collections
import json
import pathlib
import sys
import tempfile

import numpy as np
from scipy.spatial import cKDTree

import calera_calle as calle
from bordes import Piezas, alza, guarda, lee, muro
from frentes import seto
from mundo import une

patios, ronda = calle.patios, calle.ronda
# de, a, costado para quien va a Guasca, alto, metros desde el asfalto
CIPRES = [(29600, 29745, 'der', 7, 4.5), (29765, 29845, 'der', 3.6, 5), (29850, 30085, 'der', 6.2, 4.2), (30095, 30170, 'der', 9, 4.8), (30095, 30165, 'izq', 8, 6),
          (30280, 30375, 'der', 8.5, 4.6), (30440, 30680, 'izq', 8, 9), (31085, 31180, 'izq', 10, 9), (31200, 31300, 'der', 7, 7), (31200, 31360, 'izq', 10, 8),
          (31480, 31860, 'izq', 9, 8), (31870, 31930, 'izq', 6, 6), (32060, 32120, 'izq', 3.5, 6), (32170, 32300, 'izq', 8, 8), (32545, 32720, 'der', 8.5, 4.4),
          (32790, 33000, 'izq', 12, 9), (32800, 32960, 'der', 11, 8)]
MATAS = [(31095, 31185, 'der', 2.6, 5.5), (31690, 31870, 'der', 2.8, 6)]
SETOS = [(30945, 31085, 'der', 2.2, 4.6, 1.2), (32420, 32535, 'izq', 2, 4.6, 1.2), (32462, 32535, 'der', 3.2, 4.2, 1.6)]
TAPIAS = [(32285, 32415, 'der', 2.1, 5.4, 'i_crema'), (32230, 32330, 'izq', 1.9, 6, 'i_crema'), (32560, 32700, 'izq', 1.8, 6, 'i_crema'), (32780, 32900, 'izq', 1.5, 6, 'i_crema')]


def libre(V, de, a, lado, d, cada):
    """Puntos del tramo, y cuales no caen en una casa, un cruce ni una entrada."""
    signo, s = 1 if lado == 'der' else -1, np.arange(de, a + .1, cada)
    b = V.b(s, signo)
    P, n = V.suelo(s, (b + d) * signo)
    casa = V.fachada(s, signo)
    pisado = np.array([str(k).startswith(('losa', 'asfalto', 'destapado', 'grava', 'patio', 'anden')) for k in n])
    dentro, _ = V.suelo(s, (b + d - 1) * signo)
    u = (dentro - P) * [1, 0, 1]
    return s, P, u / np.linalg.norm(u, axis=1)[:, None], (casa > d + 1.6) & ~pisado & np.isfinite(P[:, 1])


def principal(vias):
    g, cuenta = np.random.default_rng(341), collections.Counter()
    T = json.load(open(vias))
    T['LCG'] = [f for f in T['LCG'] if f[0] > 29450]
    corto = pathlib.Path(tempfile.mkdtemp()) / 'vias.json'
    corto.write_text(json.dumps(T))
    V = patios.Via(corto, 'LCG', 33150)
    Z, arboles = Piezas(V.R), []
    for de, a, lado, alto, d in CIPRES:
        s, P, n, ok = libre(V, de, a, lado, d, 2.1 if alto < 9 else 2.7)
        for i in np.flatnonzero(ok):
            p, h = P[i] - n[i] * g.uniform(-.35, .9), alto * g.uniform(.78, 1.12)
            arboles.append((p[0], p[2], h, max(4.4, h * .8) * g.uniform(.9, 1.15), 127))
            cuenta['cipreses'] += 1
    for de, a, lado, alto, d in MATAS:
        s, P, n, ok = libre(V, de, a, lado, d, 1.5)
        for i in np.flatnonzero(ok):
            p, h = P[i] - n[i] * g.uniform(-.3, 1.4), alto * g.uniform(.7, 1.15)
            arboles.append((p[0], p[2], h, h * g.uniform(1.1, 1.5), 97))
            cuenta['matas'] += 1
    for de, a, lado, alto, d, fondo in SETOS:
        s, P, n, ok = libre(V, de, a, lado, d, 2.)
        for i in patios.seguidos(ok):
            seto(Z, P[i], n[i], s[i], alto, fondo, g)
            cuenta['metros de seto'] += int(np.ptp(s[i]))
    for de, a, lado, alto, d, piel in TAPIAS:
        s, P, n, ok = libre(V, de, a, lado, d, 2.)
        for i in patios.seguidos(ok):
            p, u, t = P[i], n[i], s[i]
            muro(Z, p, u, t, alto, piel, .24)
            for w in (u, -u):   # caballete de teja a dos aguas
                Z.cinta(alza(p + w * .3, alto - .04), alza(p, alto + .16), t / 2.2, 0, .18, w * .5 + [0, 1, 0], 'teja', 'medio')
            cuenta['metros de tapia'] += int(np.ptp(t))
    nuevas = collections.defaultdict(list)
    for m in [m for M in Z.mallas().values() for m in M]:
        clave = np.floor(m['p'][m['f']].mean(1)[:, [0, 2]] / 1024).astype(int)
        for u in np.unique(clave, axis=0):
            nuevas['z-%d_%d' % tuple(u)].append(dict(m, f=m['f'][(clave == u).all(1)]))
        cuenta['triangulos'] += len(m['f'])
    for f in V.archivos:
        if f.stem in nuevas:
            guarda(f, une(lee(f), nuevas.pop(f.stem)))
    assert not nuevas, list(nuevas)
    K = type('A', (), {'cerros': True})
    q = np.array(Z.choques, float).reshape(-1, 8)
    q[:, 4:6] -= 2000
    q[:, :6] = np.round(q[:, :6] * 100)
    C = ronda.lee_tabla(K, 'choques.bin', 8)
    ronda.deja(K, 'choques.bin', np.vstack([C, q.astype(int)]), np.ones(len(C) + len(q), bool))
    G = ronda.lee_tabla(K, 'arboles.bin', 6)
    viejos = (G[:, 3] > 0) & (G[:, 3] < 90) & (cKDTree([a[:2] for a in arboles if a[4] == 127]).query(G[:, :2] / 10)[0] < 2.6)
    G[viejos, 3] *= -1   # matas que quedaban delante de la cerca viva
    cuenta['matas quitadas'] = int(viejos.sum())
    N = np.array([[x * 10, z * 10, G[np.hypot(G[:, 0] / 10 - x, G[:, 1] / 10 - z).argmin(), 2], h * 20, w * 20, k] for x, z, h, w, k in arboles])
    ronda.deja(K, 'arboles.bin', np.vstack([G, np.round(N).astype(G.dtype)]), np.ones(len(G) + len(N), bool))
    cuenta['choques'] = len(q)
    print(dict(cuenta))


if __name__ == '__main__':
    principal(sys.argv[1])
