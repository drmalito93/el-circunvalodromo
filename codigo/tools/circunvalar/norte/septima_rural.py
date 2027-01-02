"""La Septima de la calle 170 a La Caro (SEN 11560 a 18950): los dos costados como se ven en 50 fotos de 2025, una cada 150 m.

Uso, desde codigo/, una sola vez, despues de septima_separador.py y antes de dorso.py:
  python3 tools/circunvalar/norte/septima_rural.py vias.json && python3 tools/circunvalar/dorso.py vias.json septima arregla
Salen los muros, setos y rejas que el mapa habia repartido al azar y entran los de las fotos. De donde a donde va cada cosa es aproximado a unos 30 m.
I y D son los costados de quien va a La Caro: D es el cerro. Los grafitis son dibujos propios.
"""
import collections
import pathlib
import sys

import numpy as np
from scipy.spatial import cKDTree

AQUI = pathlib.Path(__file__).resolve().parent
sys.path[:0] = [str(AQUI), str(AQUI.parent)]
import autopista_orillas as autopista  # noqa: E402
import guasca_cuchilla  # noqa: E402,F401  (la clase 'monte')
import guatavita_orillas as orillas  # noqa: E402
import patios  # noqa: E402
import ronda  # noqa: E402
from bordes import guarda, jersey, lee  # noqa: E402
from mundo import CERROS  # noqa: E402
from septima_calle import MUROS as VIEJOS, grupos  # noqa: E402
from septima_muros import Eje, pared  # noqa: E402

patios.CERROS = ronda.CERROS = CERROS.parent / 'septima'
orillas.CLASES['monte'] = (orillas.CLASES['monte'][0], 3.8, 1.25)
# de, a, hasta que distancia del eje a cada lado (I, D): muros, setos y rejas que salen
QUITA = [(11560, 17300, 21, 21), (17300, 18005, 0, 21), (18335, 18950, 0, 17)]
ANDEN = []
CUNETA = [(12930, 13070, 'D'), (15030, 15130, 'D'), (16060, 16210, 'I'), (17340, 17990, 'D'), (18335, 18480, 'D'), (18570, 18930, 'D')]
BOSQUES = [
    (11740, 11840, 'D', 'mixto', 6, 14, 2), (11950, 12000, 'D', 'acacia', 9, 11, 1), (12050, 12190, 'D', 'monte', 6, 4, 2), (12100, 12125, 'D', 'cipres', 7, 10, 1),
    (12200, 12330, 'D', 'monte', 5, 5, 1), (12210, 12320, 'D', 'euc', 9, 14, 1), (12340, 12430, 'D', 'acacia', 7, 8, 1), (12490, 12590, 'D', 'acacia', 9, 11, 2),
    (12790, 12960, 'D', 'monte', 4.5, 6.5, 3), (12960, 13080, 'D', 'monte', 6, 4, 2), (13080, 13260, 'D', 'monte', 5, 6.5, 3), (13260, 13360, 'D', 'euc', 7, 15, 2),
    (13380, 13530, 'D', 'acacia', 8, 10, 2), (13690, 13810, 'D', 'acacia', 5.5, 10, 2), (13690, 13810, 'D', 'monte', 5, 4, 1), (13900, 14000, 'D', 'monte', 8, 5, 2),
    (14120, 14300, 'D', 'monte', 7, 6.5, 2), (14300, 14440, 'D', 'pino', 7, 12, 2), (14440, 14570, 'D', 'acacia', 8, 9, 2), (14580, 14740, 'D', 'acacia', 6, 9, 2),
    (14740, 14900, 'D', 'monte', 6, 6.5, 2), (14970, 15130, 'D', 'acacia', 6, 9, 2), (15190, 15310, 'D', 'acacia', 8, 8, 1), (15480, 15600, 'D', 'monte', 8, 6, 2),
    (15620, 15770, 'D', 'monte', 5, 7, 2), (16000, 16070, 'D', 'acacia', 7, 9, 1), (16230, 16400, 'D', 'acacia', 7, 11, 1), (16410, 16530, 'D', 'acacia', 8, 10, 1),
    (16830, 16960, 'D', 'pino', 5, 12, 2), (16830, 16960, 'D', 'monte', 4.5, 3.5, 1), (16970, 17110, 'D', 'monte', 10.5, 7, 2), (17130, 17330, 'D', 'monte', 5, 8, 3),
    (17420, 17580, 'D', 'monte', 6, 4, 1), (17580, 17700, 'D', 'monte', 10.5, 6, 2), (17700, 17880, 'D', 'monte', 6.5, 4.5, 1), (18600, 18760, 'D', 'monte', 9, 6, 2),
    (11610, 11680, 'I', 'cipres', 9, 10, 1), (11880, 11960, 'I', 'euc', 10, 12, 1), (12170, 12290, 'I', 'acacia', 9, 10, 1), (12330, 12470, 'I', 'acacia', 7.5, 10, 2),
    (12480, 12600, 'I', 'euc', 10, 10, 1), (12790, 12930, 'I', 'monte', 7, 6, 2), (12940, 13160, 'I', 'monte', 6, 4.5, 2), (12960, 13160, 'I', 'euc', 11, 15, 1),
    (14290, 14400, 'I', 'pino', 6, 14, 2), (14420, 14570, 'I', 'acacia', 4.8, 9, 1), (15180, 15330, 'I', 'acacia', 5.5, 9, 2), (15330, 15570, 'I', 'acacia', 5.5, 11, 2),
    (15640, 15730, 'I', 'monte', 6, 5, 2), (15790, 15900, 'I', 'cipres', 8, 12, 1), (15960, 16050, 'I', 'acacia', 6, 8, 1), (16090, 16200, 'I', 'euc', 8.5, 14, 1),
    (16260, 16330, 'I', 'acacia', 8, 8, 1), (16560, 16860, 'I', 'pino', 5, 13, 2), (16870, 17000, 'I', 'monte', 5, 5.5, 2), (17190, 17260, 'I', 'cipres', 7, 11, 1)]
# de, a, costado, alto, metros desde el asfalto, textura, con teja
TAPIAS = [(11590, 11870, 'I', 2.6, 5, 'graf_muro:0', False), (11880, 12000, 'I', 1.9, 5.5, 'graf_muro:2', False), (12030, 12140, 'I', 1.8, 6, 'graf_otro:0', False),
          (12160, 12300, 'I', 1.8, 5.5, 'tela_verde', False), (12310, 12450, 'I', 1.4, 6.2, 'tela_verde', False), (12480, 12610, 'I', .8, 6, 'ladrillo', False), (12690, 12780, 'I', .7, 7, 'ladrillo', False),
          (12600, 12650, 'D', 2.2, 7, 'i_qpiedra', False), (12700, 12785, 'D', 2.8, 7, 'i_qpiedra', False), (14440, 14570, 'D', 1.6, 6, 'piedra', False),
          (16080, 16190, 'D', 1.4, 6, 'i_qpiedra', False), (16540, 16690, 'D', 1.7, 6, 'ladrillo', True), (16690, 16825, 'D', 1.8, 6, 'piedra', True),
          (16965, 17115, 'D', 1.9, 8.5, 'i_qpiedra', False), (17585, 17690, 'D', 3, 8.5, 'i_qpiedra', True)]
SETOS = [(15000, 15150, 'I', 1.7, 6, 1.2), (15770, 15880, 'I', 2.2, 5, 1.4), (16060, 16200, 'I', 2.1, 4.6, 1.3)]
TALUDES = [(13250, 13340, 'D', 1.6, .6, 'grava'), (13830, 13900, 'D', 5, .45, 'grava'), (17420, 17575, 'D', 7, .3, 'roca'), (17700, 17885, 'D', 7, .35, 'roca'), (17900, 17985, 'D', 3, .7, 'grava')]
BARANDAS = [(17330, 17660, 'I'), (18700, 18940, 'I')]
# de, a, costado, ancho: tierra pisada entre la calzada y el potrero
TIERRA = [(11600, 11665, 'D', 5), (12205, 12300, 'D', 3.5), (12330, 12440, 'I', 4.5), (12640, 12720, 'I', 3), (12650, 12700, 'D', 4), (13220, 13335, 'I', 9), (13545, 13660, 'I', 8),
          (13560, 13600, 'D', 6), (13665, 13800, 'I', 10), (13840, 13925, 'I', 10), (13900, 13940, 'D', 4), (14430, 14565, 'I', 3.6), (14735, 14830, 'I', 9), (14895, 14970, 'D', 8),
          (15190, 15245, 'I', 9), (15500, 15550, 'I', 5), (16250, 16345, 'D', 5), (16395, 16525, 'D', 5.5), (17150, 17245, 'I', 4)]
SEPARA = [(17860, 18490, 1.35)]   # barrera amarilla y negra entre las dos calzadas: de, a, metros desde el asfalto


def muro(Z, P, n, s, alto, textura, grueso=.2, liso=orillas.muro):
    """Con 'capa:fila', el alto del muro muestra una de las tres franjas de grafitis, y cambia de franja cada 24 m."""
    capa, _, fila = textura.partition(':')
    if not fila:
        return liso(Z, P, n, s, alto, textura, grueso)
    for j in range(0, len(s) - 1, 12):
        k = slice(j, j + 13)
        pared(Z, P[k], n[k], s[k], np.full(len(s[k]), alto), capa, (int(fila) + j // 12) % 3, grueso)


orillas.muro = muro


def quita(vias, cuenta):
    V = Eje(vias, 'SEN')

    def zona(x, z):
        s, q = V.sq(x, z)
        return np.any([(s > a) & (s < b) & (q > -i) & (q < d) & (np.abs(q) > 3.4) for a, b, i, d in QUITA], axis=0)
    for f in V.archivos:
        mallas, borrados, toca = lee(f), [np.full((1, 3), 1e9)], False
        for m in mallas:
            if m['t'] not in ('medio', 'cerca') or m['k'] not in ('a', 'b', 'c') or not len(m['f']):
                continue
            capa = np.array(V.R[m['k']])[m['l'][m['f'][:, 0]]]
            c = np.flatnonzero(np.isin(capa, [*VIEJOS, 'lad_claro']))
            if not len(c):
                continue
            T = m['p'][m['f'][c]]
            g = grupos(m['p'], m['f'][c])
            lo, hi = np.full(g.max() + 1, 1e9), np.full(g.max() + 1, -1e9)
            np.minimum.at(lo, g, T[..., 1].min(1))
            np.maximum.at(hi, g, T[..., 1].max(1))
            # un muro largo sube con la via: se mide cada triangulo, no la pieza entera
            bajo = (np.ptp(T[..., 1], 1) < np.where(capa[c] == 'lad_claro', 6, 3.3)) & ((hi - lo)[g] < 9)
            k = c[bajo & zona(*T.mean(1)[:, [0, 2]].T)]
            borrados.append(m['p'][m['f'][k]].reshape(-1, 3))
            m['f'], toca = np.delete(m['f'], k, 0), toca or len(k) > 0
            cuenta['triangulos quitados'] += len(k)
        arbol = cKDTree(np.vstack(borrados))
        for m in mallas if toca else ():   # las tapas de lo que salio
            if m['t'] == 'medio' and m['k'] == 'b' and len(m['f']):
                k = (m['l'][m['f'][:, 0]] == V.R['b'].index('concreto')) & (arbol.query(m['p'][m['f']])[0] < .3).all(1)
                m['f'] = m['f'][~k]
                cuenta['triangulos quitados'] += int(k.sum())
        if toca:
            guarda(f, mallas)
    K = type('A', (), {'cerros': True})
    T = ronda.lee_tabla(K, 'choques.bin', 8)
    k = zona((T[:, 0] + T[:, 2]) / 200, (T[:, 1] + T[:, 3]) / 200) & (T[:, 6] == 0) & (T[:, 5] - T[:, 4] < 420)
    T[k, 5] = T[k, 4]
    ronda.deja(K, 'choques.bin', T, np.ones(len(T), bool))
    cuenta['choques quitados'] = int(k.sum())


def ademas(Z, V, g, cuenta):
    zonas = []
    for de, a, lado, ancho in TIERRA:
        hecho, _ = patios.piso(Z, V, de, a, 'I' if lado == 'D' else 'D', ancho, 'grava', g)   # patios.py cuenta los costados al reves
        cuenta['metros de tierra'] += hecho
        if hecho < .5 * (a - de):
            print('poca tierra', de, a, lado, hecho)
        zonas.append((de, a, lado, 0, ancho))
    for de, a, d in SEPARA:
        s, P, n, ok = orillas.libre(V, de, a, 'I', d, 3.)
        for i in patios.seguidos(ok, 4):
            jersey(Z, P[i], n[i], s[i])
            cuenta['metros de separador'] += int(np.ptp(s[i]))
    puntos = [autopista.ademas(Z, V, g, cuenta, sys.modules[__name__])]
    for de, a, lado, d0, d1 in zonas:
        s, signo = np.arange(de, a, 1.5), 1 if lado == 'D' else -1
        for d in np.arange(d0, d1, 1.5):
            x, _, z = V.en(s, (V.b(s, signo) + d) * signo)
            puntos.append(np.c_[x, z])
    return np.vstack(puntos)


if __name__ == '__main__':
    total = collections.Counter()
    quita(sys.argv[1], total)
    print(dict(total))
    sin_cerca = [(a, b, l, d + 1) for a, b, l, _, d, *_ in TAPIAS + SETOS] + [(a, b, l, w) for a, b, l, w in TIERRA] + [(a, b, l, 9) for a, b, l, c, d, *_ in BOSQUES if c == 'monte']
    orillas.principal(sys.argv[1], (11450, 19050), dict(ANDEN=ANDEN, CUNETA=CUNETA, BOSQUES=BOSQUES, TAPIAS=TAPIAS, SETOS=SETOS, ademas=ademas, sin_cerca=sin_cerca), 'SEN')
