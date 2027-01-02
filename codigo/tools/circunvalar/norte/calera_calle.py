"""La via de Patios a La Calera como en las fotos: taludes cortados, gaviones, puente peatonal, setos, y sin los muros inventados.

Uso, desde codigo/ y una sola vez sobre el mapa anterior:
  VITE_STAGE=circunvalar node tools/circunvalar/vias.mjs vias.json calera
  python3 tools/circunvalar/norte/calera_calle.py vias.json && python3 tools/circunvalar/dorso.py vias.json calera arregla
La tabla se lleno a ojo con una foto de Mapillary cada 80 m entre los metros 560 y 4560, y cada 350 m hasta el 10800: un tramo puede correrse unos
15 m. Los metros son los de LCG, desde Patios; I y D, los costados de quien baja a La Calera. El terreno de esa zona es de satelite y no trae los
cortes de la via: cada talud es una cara nueva junto a la berma, con pasto encima hasta alcanzar la loma, y no sube mas de lo que la loma permite.
"""
import collections
import pathlib
import sys

import numpy as np

AQUI = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI.parent))
import patios  # noqa: E402
import ronda  # noqa: E402
from bordes import Piezas, guarda, lee, suave  # noqa: E402
from frentes import seto  # noqa: E402
from mundo import CERROS, une  # noqa: E402

CARPETA = CERROS.parent / 'calera'
patios.CERROS = ronda.CERROS = CARPETA
OTRO = {'I': 'D', 'D': 'I'}   # patios.py mira la via al reves

# de, a, costado, alto, cuanto se recuesta por metro de alto, textura
TALUDES = [
    (684, 728, 'I', 4, .2, 'concreto_lanzado'), (866, 965, 'I', 5, .5, 'tela_verde'),
    (1868, 1908, 'I', 1.9, .06, 'piedra'), (2030, 2068, 'I', 2.2, .7, 'concreto_lanzado'),
    (2098, 2142, 'I', 1.9, .06, 'piedra'), (2184, 2228, 'I', 1.7, .06, 'piedra'), (2340, 2388, 'I', 4.5, .45, 'tela_verde'),
    (2390, 2500, 'I', 6, .3, 'concreto_lanzado'), (2664, 2738, 'I', 6, .3, 'concreto_lanzado'), (2838, 2872, 'I', 4, .25, 'concreto_lanzado'),
    (2870, 2896, 'I', 4, .5, 'tela_verde'), (2962, 3052, 'I', 6, .6, 'tela_verde'), (3068, 3166, 'I', 6.5, .35, 'tela_verde'), (3166, 3268, 'I', 6, .3, 'concreto_lanzado'),
    (7960, 8060, 'D', 5, .4, 'concreto_lanzado'),
]
SETOS = [(3225, 3300, 'D', 1.8, 1.9, 1.2), (4338, 4425, 'I', 1.8, 2.3, 1.)]
# Muros que las fotos no muestran: de, a, costado
QUITA = [(530, 720, 'I'), (570, 670, 'D'), (790, 920, 'D'), (790, 850, 'I'), (950, 1000, 'D'), (1050, 1120, 'I'), (1210, 1320, 'I'), (1230, 1340, 'D'),
         (3110, 3160, 'D'), (3250, 3310, 'D'), (3270, 3340, 'I'), (3750, 3820, 'I'), (3750, 3820, 'D'), (4190, 4290, 'I'), (4190, 4250, 'D'), (4470, 4510, 'D'),
         (10090, 10170, 'I'), (10110, 10170, 'D'), (10510, 10590, 'I'), (10510, 10590, 'D')]
MURO = ('i_cal', 'i_crema', 'lad_claro', 'lad_ocr', 'lad_osc', 'ciu_concr', 'concreto', 'panete')
PUENTE = 3862


def talud(Z, V, de, a, lado, alto, recuesta, piel, azar, cuenta, atras=0., tras=7., aspero=False):
    signo, s = 1 if lado == 'D' else -1, np.arange(de, a + .1, 2.)
    b = V.b(s, signo) + atras
    pie = V.suelo(s, (b + 1.) * signo)[0]
    y = suave(np.where(np.isfinite(pie[:, 1]), pie[:, 1], np.interp(s, V.s, V.y)), 3)
    lejos = 1. + recuesta * alto + tras
    loma = V.encima(s, b, np.full(len(s), lejos), signo, .5, 9)[:, 1]
    casa = V.fachada(s, signo) > min(1. + recuesta * alto + atras, 13)
    H = np.minimum(alto * (1 + np.interp(s, s[::4], azar.uniform(*((-.5, .25) if aspero else (-.12, .08)), len(s[::4])))), loma - y + 1.)
    H = suave(H, 3) * np.clip(np.minimum(s - de, a - s) / (28 if atras else 7), 0, 1) ** .6 * casa
    if np.median(H) < .8:
        print('sin loma para el talud', de, a, lado, 'loma', np.round(np.median(loma - y), 1))
        return
    k = 8 if atras or aspero else 5
    bulto = azar.uniform(-1, 1, (len(s), k)) * (.55 if aspero else {'piedra': 0, 'tela_verde': .2, 'cantera': .9}.get(piel, .12))
    bulto[:, 0] = 0
    T = np.linspace(0, 1, k)
    d = 1. + recuesta * H[:, None] * T + bulto * np.minimum(H, 1)[:, None]
    F = V.suelo(np.repeat(s[:, None], k, 1), (b[:, None] + d) * signo)[0]
    F[..., 1] = y[:, None] - .3 + (H[:, None] + .3) * T
    # Encima, pasto hasta la loma.
    m = 6
    e = np.linspace(0, 1, m)
    dt = d[:, -1:] + (lejos + .6 - d[:, -1:]) * e
    G = V.encima(np.repeat(s[:, None], m, 1), b[:, None], dt, signo, .5, 9)
    borde = (y + H)[:, None]
    G[..., 1] = np.maximum(G[..., 1] + .05 * (1 - e), borde + (G[:, -1:, 1] - .15 - borde) * e)
    G[:, 0, 1], G[:, 0, [0, 2]] = y + H, F[:, -1, [0, 2]]
    G[:, -1, 1] = V.suelo(s, (b + dt[:, -1]) * signo)[0][:, 1] - .15
    mira = (F[:, :1] - F[:, -1:]) * [1, 0, 1] + [0, .1, 0]
    metros = {'piedra': 2.4, 'cantera': 9}.get(piel, 4)
    for i in range(len(s) - 1):
        if max(H[i], H[i + 1]) < .1:
            continue
        for j in range(k - 1):
            uv = [[s[x] / metros, H[x] * T[y] / metros] for x, y in ((i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1))]
            Z.cara([F[i, j], F[i + 1, j], F[i + 1, j + 1], F[i, j + 1]], uv, mira[i, 0], piel, 'medio')
        for j in range(m - 1):
            q = [G[i, j], G[i + 1, j], G[i + 1, j + 1], G[i, j + 1]]
            if np.isfinite(q).all():
                Z.cara(q, [[p[0] / 4, p[2] / 4] for p in q], [0, 1, 0], 'pasto', 'suelo')
    Q = np.c_[F[:, 0, 0], y, F[:, 0, 2]]
    alta = H > .5
    for i in patios.seguidos(alta, 3) if atras < 6 else ():
        Z.choque(Q[i], 2.5, 2)
    cuenta['talud ' + piel] += round(np.ptp(s))


def principal(vias):
    V, azar, cuenta = patios.Via(vias, 'LCG', 11300), np.random.default_rng(7), collections.Counter()
    Z, lineas = Piezas(V.R), []
    for t in TALUDES:
        talud(Z, V, *t, azar, cuenta)
    for de, a, lado, d, alto, fondo in SETOS:
        s, P, n, ok = patios.linea(V, de, a, OTRO[lado], d)
        for i in patios.seguidos(ok):
            seto(Z, P[i], n[i], s[i], alto, fondo, azar)
            lineas.append(P[i])
            cuenta['seto'] += round(np.ptp(s[i]))
    patios.puente(Z, V, PUENTE, 'amarillo')

    def zona(x, z, tablas, d0, d1):
        """Que puntos caen en los tramos de la tabla, entre d0 y d1 del eje."""
        out = np.zeros(len(x), bool)
        for de, a, lado in tablas:
            for s in np.arange(de, a, 2.):
                cx, _, cz = V.en(s, 0)
                h = np.interp(s, V.s, V.h)
                c = np.flatnonzero((np.abs(x - cx) < 25) & (np.abs(z - cz) < 25))
                q, l = (x[c] - cx) * np.cos(h) + (z[c] - cz) * np.sin(h), -(x[c] - cx) * np.sin(h) + (z[c] - cz) * np.cos(h)
                q = q * (1 if lado == 'D' else -1)
                out[c[(np.abs(l) < 1.2) & (q > d0) & (q < d1)]] = True
        return out
    corte = [(t[0], t[1], t[2]) for t in TALUDES]
    G = ronda.lee_tabla(type('A', (), {'cerros': True}), 'arboles.bin', 6)
    x, z = G[:, 0] / 10, G[:, 1] / 10
    fuera = zona(x, z, corte, 3, 9)
    for P in lineas:
        for p in P:
            fuera |= np.hypot(x - p[0], z - p[2]) < 1.5
    G[fuera, 3] = -np.abs(G[fuera, 3])   # con alto negativo el juego no los siembra
    A = type('A', (), {'cerros': True})
    ronda.deja(A, 'arboles.bin', G, np.ones(len(G), bool))
    cuenta['arboles quitados'] = int(fuera.sum())

    nuevas = collections.defaultdict(list)
    for m in [m for L in Z.mallas().values() for m in L]:
        c = (m['p'].min(0) + m['p'].max(0)) / 2
        nuevas['z-%d_%d' % (np.floor(c[0] / 1024), np.floor(c[2] / 1024))].append(m)
    quitados = []
    for f in V.archivos:
        mallas = lee(f)
        for m in mallas:
            if m['t'] not in ('medio', 'cerca') or m['k'] not in ('a', 'b') or not len(m['f']):
                continue
            nombre = np.array(V.R[m['k']])[m['l'][m['f'][:, 0]]]
            p = m['p'][m['f']]
            # Solo muros delgados y bajos: las piezas de una casa son mas altas o estan mas lejos.
            c = patios_piezas(m) if m['t'] == 'medio' else None
            k = np.zeros(len(p), bool)
            if c is not None:
                alta = np.zeros(c.max() + 1)
                np.maximum.at(alta, c, np.ptp(p[..., 1], axis=1))
                k = np.isin(nombre, MURO) & (alta[c] < 3.3) & zona(*p.mean(1)[:, [0, 2]].T, QUITA, 3, 11) & muros(p, c)
            else:
                k = np.isin(nombre, ('corteza', 'strada_metal', 'pal_ext')) & zona(*p.mean(1)[:, [0, 2]].T, corte, 4, 9) & (np.ptp(p[..., 1], axis=1) < 2)
            if k.any():
                quitados.append(p[k].mean(1))
                m['f'] = m['f'].copy()
                m['f'][k] = m['f'][k][:, :1]
                cuenta['quitado ' + m['t']] += int(k.sum())
        guarda(f, une(mallas, nuevas.pop(f.stem, [])))
    if nuevas:
        print('sin archivo', list(nuevas))
    T = ronda.lee_tabla(A, 'choques.bin', 8)
    mx, mz = (T[:, 0] + T[:, 2]) / 200, (T[:, 1] + T[:, 3]) / 200
    bajo = T[:, 5] - T[:, 4] < 420
    sobra = bajo & (zona(mx, mz, QUITA, 3, 11) & (T[:, 6] == 0) | zona(mx, mz, corte, 4, 9) & (T[:, 6] == 1))
    if quitados:
        from scipy.spatial import cKDTree
        sobra &= cKDTree(np.vstack(quitados)[:, [0, 2]]).query(np.c_[mx, mz])[0] < 6
    T[sobra, 2:4], T[sobra, 4:6] = T[sobra, :2], 0
    cuenta['choques quitados'] = int(sobra.sum())
    q = np.array(Z.choques, float).reshape(-1, 8)
    q[:, 4:6] -= 2000
    q[:, :6] = np.round(q[:, :6] * 100)
    T = np.vstack([T, q.astype(int)])
    ronda.deja(A, 'choques.bin', T, np.ones(len(T), bool))
    cuenta['choques nuevos'] = len(q)
    print(dict(cuenta))


def patios_piezas(m):
    """Numero de pieza de cada triangulo: los que comparten esquinas."""
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components
    _, w = np.unique(np.round(m['p'] * 20).astype(int), axis=0, return_inverse=True)
    g = w.ravel()[m['f']]
    n = g.max() + 1
    e = connected_components(coo_matrix((np.ones(2 * len(g)), (g[:, [0, 0]].T.ravel(), g[:, [1, 2]].T.ravel())), (n, n)), False)[1]
    return np.unique(e[g[:, 0]], return_inverse=True)[1].ravel()


def muros(p, c):
    """Las piezas delgadas vistas desde arriba, que son muros y no casas."""
    out = np.zeros(len(p), bool)
    orden = np.argsort(c, kind='stable')
    ids, ini = np.unique(c[orden], return_index=True)
    for a, b in zip(ini, [*ini[1:], len(c)]):
        t = orden[a:b]
        n = np.cross(p[t, 1] - p[t, 0], p[t, 2] - p[t, 0])
        area = np.linalg.norm(n, axis=1) / 2
        techo, pared = (area * (np.abs(n[:, 1]) > 1.6 * area)).sum(), area.sum()
        out[t] = techo < .25 * pared and np.ptp(p[t][..., 1]) < 12
    return out


if __name__ == '__main__':
    principal(sys.argv[1])
