"""Busca superficies que se ven transparentes desde la via, y las arregla.

Uso: python3 tools/circunvalar/dorso.py vias.json [arregla] [cerros|septima|calera|norte|yerbabuena|tocancipa] [repaso] [desde=poses.json]     (vias.json: ver vias.mjs)
Para una zona del norte, vias.json solo trae las vias de esa zona (vias.mjs salida.json septima).
El juego solo pinta una cara de cada triangulo (hojas a y b). Desde las vias se lanzan rayos en todas las
direcciones, a la altura del chofer y de la camara de atras, y se anota que triangulos se ven por detras.
Una pieza que solo se ve por detras esta al reves: se voltea. A una cara suelta que se ve por los dos lados se
le agrega el otro lado. Las caras nuevas van al final de su malla, para no mover la numeracion de cerros/cortes.bin.
`repaso` lanza el doble de rayos en otras direcciones y ya no voltea nada: solo agrega el lado que falte.
`desde=` mira tambien desde donde se tomaron las fotos (poses.json, con `y` en metros sobre el mar), hacia los dos costados.
"""
import collections
import json
import sys

import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree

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


def desde_fotos(E, F, simple, ruta, ancho=120, alto=80):
    atras = np.zeros(len(F), int)
    for p in json.load(open(ruta)):
        f = np.array([p['fx'], p['fy'], p['fz']])
        f /= np.linalg.norm(f)
        r = np.array([-f[2], 0, f[0]]) / np.hypot(f[0], f[2])
        t = np.tan(np.radians(p['fov'] / 2))
        a, b = np.meshgrid(((np.arange(ancho) + .5) / ancho * 2 - 1) * t * ancho / alto, ((np.arange(alto) + .5) / alto * 2 - 1) * t)
        D = f + a.ravel()[:, None] * r + b.ravel()[:, None] * np.cross(r, f)
        D /= np.linalg.norm(D, axis=1)[:, None]
        i, d = E.rayo(np.tile([p['x'], p['y'], p['z']], (len(D), 1)), D)
        k = (i >= 0) & (d < 220)
        i = i[k]
        np.add.at(atras, i[((D[k] * E.n[i]).sum(1) > .02) & simple[i]], 1)
    return atras


def apunta(P, F, E, cuales, vias, lejos=38):
    """Los rayos al azar no alcanzan a las puntas y los travesanos: a cada cara menuda se le apunta desde la via."""
    vistas = np.zeros(len(F), int)
    ojos = np.vstack([np.array(vias[v])[::3, 1:4] for v in vias if vias[v]]) + [0, 1.6, 0]
    c = P[F[cuales]].mean(1)
    K = cKDTree(ojos[:, [0, 2]])
    for a in range(0, len(cuales), 40000):
        L = K.query_ball_point(c[a:a + 40000][:, [0, 2]], lejos)
        t = np.repeat(np.arange(a, a + len(L)), [len(x) for x in L])
        if not len(t):
            continue
        o = ojos[np.concatenate([np.array(x, int) for x in L])]
        D = c[t] - o
        largo = np.linalg.norm(D, axis=1)
        D /= largo[:, None]
        q = (D * E.n[cuales[t]]).sum(1) > .12
        t, o, D, largo = t[q], o[q], D[q], largo[q]
        i, d = E.rayo(o, D)
        np.add.at(vistas, cuales[t[(i == cuales[t]) & (np.abs(d - largo) < .05)]], 1)
    return vistas


def piezas(P, F, I):
    """Numero de pieza de cada triangulo: caras de la misma malla y textura que comparten puntas."""
    _, punto = np.unique(np.round(P * 50).astype(int), axis=0, return_inverse=True)
    grupo = np.repeat(I[:, 0] * 1000 + I[:, 2], 3)
    _, k = np.unique(np.c_[punto.ravel()[F].ravel(), grupo], axis=0, return_inverse=True)
    k = k.ravel().reshape(-1, 3)
    G = coo_matrix((np.ones(2 * len(F)), (np.r_[k[:, 0], k[:, 1]], np.r_[k[:, 1], k[:, 2]])), shape=(k.max() + 1,) * 2)
    return connected_components(G, False)[1][k[:, 0]]


def con_par(P, F, n):
    """Triangulos que ya tienen otro igual pegado y mirando al contrario."""
    _, punto = np.unique(np.round(P * 50).astype(int), axis=0, return_inverse=True)
    _, g = np.unique(np.sort(punto.ravel()[F], 1), axis=0, return_inverse=True)
    g = g.ravel()
    orden = np.argsort(g, kind='stable')
    primero = orden[np.r_[True, np.diff(g[orden]) > 0]]
    signo = (n * n[primero[g]]).sum(1) > 0
    return (np.bincount(g, signo) > 0)[g] & (np.bincount(g, ~signo) > 0)[g]


def adentro(P, F, n, area, par):
    """Paredes de edificio que solo se pintan hacia adentro: su cara de afuera falta, aunque desde la via casi no se vea."""
    from fachadas_fotos import edificios
    P2, F2, _, _, _, num = edificios()
    assert len(F2) == len(F)
    T, mal = P[F][:, :, [0, 2]], np.zeros(len(F), bool)
    orden = np.argsort(num, kind='stable')
    ids, ini = np.unique(num[orden], return_index=True)
    for e, a, b in zip(ids, ini, [*ini[1:], len(F)]):
        t = orden[a:b]
        techo, pared = T[t[n[t, 1] > .8]], t[(np.abs(n[t, 1]) < .1) & (area[t] > 2) & ~par[t]]
        if e < 0 or not len(techo) or not len(pared):
            continue
        c, q = T[pared].mean(1), n[pared][:, [0, 2]]

        def cubre(p):
            x = [(techo[:, (i + 1) % 3, 0] - techo[:, i, 0]) * (p[:, None, 1] - techo[:, i, 1]) - (techo[:, (i + 1) % 3, 1] - techo[:, i, 1]) * (p[:, None, 0] - techo[:, i, 0]) for i in range(3)]
            return (np.abs(sum(map(np.sign, x))) == 3).any(1)
        mal[pared] = cubre(c + q * .3) & ~cubre(c - q * .3)
    return mal


def principal(ruta, arregla, cerros, repaso=False, fotos=None):
    P, F, _, I, nombres = carga(cerros)
    simple, vias = una_cara(nombres, I), json.load(open(ruta))
    vias = {k: v for k, v in vias.items() if (k not in 'SN') == bool(cerros)}
    E = Escena(P, F)
    atras, frente = mira(P, F, E, simple, vias, 7, 5000) if repaso else mira(P, F, E, simple, vias)
    if fotos:
        vistas = desde_fotos(E, F, simple, fotos)
        print('desde las fotos, por detras:', (vistas > 0).sum(), 'triangulos')
        atras += SOLO * vistas
    menudas = np.flatnonzero(simple & (E.area > .002) & (E.area < 4) & np.array([t != 'suelo' for _, _, t, _ in nombres])[I[:, 0]])
    puntas = apunta(P, F, E, menudas, vias)
    pieza, R = piezas(P, F, I), hojas(cerros)
    A, B = np.bincount(pieza, atras), np.bincount(pieza, frente)
    reves = ((A > SOLO) & (B == 0))[pieza] & simple & (np.array([t != 'suelo' for _, _, t, _ in nombres])[I[:, 0]]) & (not repaso)
    doble = ~reves & ((atras >= SOLO) | (puntas > 0))
    par = con_par(P, F, E.n)   # los que se ven de canto
    doble &= ~par
    puntas = puntas * ~par
    if repaso:   # al suelo no hace falta mirarlo desde abajo
        hacia = adentro(P, F, E.n, E.area, par)
        print('paredes que miran hacia adentro:', hacia.sum())
        doble |= hacia
        doble &= np.array([t != 'suelo' for _, _, t, _ in nombres])[I[:, 0]]
    tela = lambda m, c: R[nombres[m][3]][c] if nombres[m][3] in R else 'foto'
    cuenta = lambda q: collections.Counter(tela(m, c) for (m, _, c), w in zip(I[q], atras[q]) for _ in range(w)).most_common(9)
    print('rayos por detras', atras.sum(), 'de', atras.sum() + frente.sum())
    print('al reves:', len(np.unique(pieza[reves])), 'piezas,', reves.sum(), 'triangulos', cuenta(reves))
    print('caras menudas que se ven por detras:', (puntas > 0).sum())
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
    principal(sys.argv[1], 'arregla' in sys.argv[2:], next((z for z in ('cerros', 'septima', 'calera', 'norte', 'yerbabuena', 'tocancipa') if z in sys.argv[2:]), False), 'repaso' in sys.argv[2:],
              next((a[6:] for a in sys.argv[2:] if a.startswith('desde=')), None))
