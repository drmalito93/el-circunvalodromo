"""Via de El Verjon, de La Virgen a Las Monas (VER 2720 a 10380): asfalto viejo sin rayas, cercas de alambre donde habia baranda, potreros y bosques.

Uso, desde codigo/, una sola vez, despues de choachi_casas.py y antes de dorso.py; al final hay que repetir cercas.mjs:
  python3 tools/circunvalar/norte/verjon_orillas.py vias.json            (de La Virgen a Las Monas)
  python3 tools/circunvalar/norte/verjon_orillas.py vias.json entrada    (de la via a La Calera a La Virgen, VER 0 a 2690)
Las tablas se leyeron a ojo en 97 fotos de Mapillary de 2024, una cada 110 m: los metros son aproximados a unos 50 m. I y D son los costados de
quien va a Las Monas. Desde el metro 10380 no se toca nada, para que el descenso de Las Monas a Bogota quede igual.
"""
import collections
import gzip
import json
import pathlib
import re
import sys
import tempfile
import types

import numpy as np
from scipy.ndimage import gaussian_filter
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree

import autopista_orillas as autopista
import guatavita_orillas as orillas
import negocios
from bordes import guarda, lee

orillas.patios.CERROS = orillas.ronda.CERROS = orillas.CERROS
ronda = orillas.ronda
orillas.CLASES['alto'] = ((64, 65, 70, 76, 64), 7., .75)
orillas.CLASES['monte'] = ((96, 97, 98, 99, 100, 101, 64, 76), 4.4, 1.15)
DE, A = 2720, 10380
TOPE = A - 60     # hasta aqui cambia el pasto
CASAS = [(86, 112, 'D'), (2462, 2504, 'I'), (3458, 3500, 'D'), (3700, 3740, 'D')]   # frentes sin matas, de verjon_casas.py
OTROS = []        # potreros del otro tramo, que ya estan en orillas.js
VIAL = [n for n in orillas.ronda.hojas(True)['a'] if n.startswith(('asfalto', 'destapado', 'cemento', 'losa', 'patio', 'grava', 'roca_via'))] + ['losa_calera']
VIEJO = [(4745, 5215), (7310, A)]                       # asfalto gastado, sin sardinel
SIN_RAYA = [(DE, 5215), (7310, A)]
# potreros abiertos: de, a, costado, desde y hasta que distancia del borde no hay arboles
POTREROS = [(3130, 3430, 'I', 1, 34), (3130, 3230, 'D', 1, 30), (3330, 3430, 'D', 1, 30), (3540, 3740, 'I', 1, 34), (3540, 3640, 'D', 1, 26), (4310, 4430, 'I', 1, 30), (4600, 4740, 'I', 1, 34),
            (4930, 5160, 'I', 1, 36), (4960, 5160, 'D', 1, 30), (6390, 6480, 'I', 3, 30), (6500, 6590, 'I', 1, 24), (6720, 6810, 'I', 1, 34), (8690, 8900, 'I', 2, 34), (9230, 9340, 'I', 1, 34),
            (9450, 9660, 'I', 1, 34), (9450, 9530, 'D', 1, 30), (10310, 10380, 'I', 1, 34)]
BOSQUES = [
    (2880, 3080, 'I', 'alto', 4, 9, 1), (2960, 3080, 'D', 'monte', 3.4, 4, 1), (3235, 3320, 'D', 'pino', 9, 13, 2), (3440, 3530, 'I', 'monte', 3.6, 4.6, 2), (3440, 3480, 'D', 'monte', 4, 4, 1),
    (3760, 3980, 'I', 'monte', 3.4, 4.6, 2), (3880, 3980, 'D', 'alto', 4, 9, 1), (4080, 4300, 'I', 'monte', 3.4, 5, 2), (4080, 4300, 'D', 'monte', 3.4, 4.6, 2), (4320, 4520, 'D', 'euc', 4.5, 17, 2),
    (4540, 4720, 'D', 'monte', 3.6, 4.6, 2), (4770, 4800, 'D', 'pino', 7, 12, 1), (4860, 4930, 'D', 'alto', 4, 9, 2), (5180, 5440, 'I', 'monte', 4, 5, 2), (5180, 5330, 'D', 'monte', 4, 4.6, 1),
    (5440, 5600, 'I', 'alto', 4, 10, 2), (5600, 6280, 'I', 'pino', 4.2, 16, 2), (5600, 6280, 'D', 'pino', 4.6, 15, 1), (6290, 6350, 'D', 'pino', 5, 13, 1), (6500, 6990, 'D', 'pino', 4.6, 15, 2),
    (6610, 6700, 'I', 'monte', 5, 4.6, 2), (6830, 7050, 'I', 'monte', 4.4, 4.4, 1), (7160, 7270, 'I', 'pino', 6, 14, 1), (7160, 7260, 'D', 'alto', 4, 10, 1), (7290, 7400, 'D', 'monte', 4, 3.6, 2),
    (7380, 7460, 'I', 'alto', 3.6, 11, 2), (7500, 7600, 'I', 'monte', 3.6, 4.6, 2), (7600, 7760, 'I', 'alto', 5, 8, 1), (7820, 7900, 'I', 'alto', 4.4, 10, 2), (7900, 8060, 'I', 'monte', 3.4, 5, 2),
    (7900, 8060, 'D', 'monte', 3.6, 5, 2), (8060, 8160, 'D', 'monte', 4.4, 3.6, 1), (8260, 8460, 'I', 'alto', 3.6, 10, 2), (8260, 8460, 'D', 'alto', 4, 10, 1), (8480, 8680, 'I', 'alto', 4, 9, 2),
    (8480, 8680, 'D', 'monte', 3.6, 5, 2), (8920, 9120, 'D', 'monte', 3.6, 3.6, 2), (9020, 9220, 'I', 'monte', 3.6, 3.8, 2), (9360, 9440, 'I', 'pino', 4.6, 13, 1), (9370, 9440, 'D', 'monte', 4, 3.4, 1),
    (9690, 9790, 'D', 'alto', 3.6, 10, 2), (9790, 9900, 'I', 'pino', 6, 12, 1), (9900, 9980, 'I', 'pino', 4.6, 12, 1), (10060, 10300, 'I', 'cipres', 5, 10, 2)]
SETOS = [(3775, 3880, 'D', 3.2, 3.2, 1.5), (2900, 2955, 'D', 3., 3.2, 1.4)]
TAPIAS = [(2740, 2850, 'I', .9, 3.2, 'piedra', False)]
TALUDES = [(7615, 7665, 'D', 5.5, .16, 'roca')]



def entrada():
    """Las mismas tablas para el primer tramo, VER 0 a 2690, segun 22 fotos de 2024. Lo usa el rally Canelazo."""
    global OTROS, DE, A, VIEJO, SIN_RAYA, POTREROS, BOSQUES, SETOS, TAPIAS, TALUDES
    OTROS = POTREROS
    DE, A = 25, 2690
    VIEJO = SIN_RAYA = [(DE, A)]
    POTREROS = [(30, 145, 'I', 1, 34), (60, 100, 'D', 1, 20), (235, 395, 'I', 2.4, 36), (900, 990, 'I', 1, 26), (1335, 1440, 'I', 2, 34), (1225, 1290, 'D', 7, 30), (2020, 2110, 'D', 6, 34), (2130, 2300, 'I', 1, 36)]
    BOSQUES = [(150, 230, 'D', 'pino', 6, 12, 1), (395, 470, 'D', 'alto', 7, 9, 2), (440, 640, 'I', 'monte', 3.6, 5, 2), (540, 640, 'D', 'alto', 5, 9, 1), (650, 890, 'I', 'alto', 3.8, 11, 2), (650, 890, 'D', 'monte', 3.6, 4.6, 2),
               (1000, 1210, 'D', 'monte', 3.6, 4.4, 2), (1000, 1210, 'I', 'monte', 4, 4.4, 1), (1180, 1330, 'I', 'alto', 4, 11, 1), (1215, 1300, 'D', 'monte', 4, 4.6, 1), (1340, 1440, 'I', 'euc', 4.2, 15, 1),
               (1450, 1540, 'I', 'monte', 4, 3.4, 2), (1540, 1690, 'I', 'alto', 4, 12, 2), (1540, 1690, 'D', 'monte', 3.6, 5, 2), (1690, 1780, 'I', 'monte', 3.8, 4.4, 2), (1690, 1780, 'D', 'monte', 4.4, 5, 2),
               (1780, 2000, 'I', 'alto', 3.8, 11, 2), (1780, 2000, 'D', 'pino', 3.8, 12, 2), (2020, 2110, 'D', 'alto', 4, 10, 1), (2110, 2330, 'D', 'alto', 4, 9, 2), (2210, 2232, 'I', 'pino', 3.8, 13, 1),
               (2510, 2640, 'I', 'alto', 3.4, 8, 2), (2510, 2690, 'D', 'monte', 4, 5, 2), (2640, 2690, 'I', 'monte', 4, 4, 1)]
    SETOS = [(400, 440, 'I', 3., 2.6, 1.4), (2560, 2690, 'D', 4.4, 2.4, 1.4)]
    TAPIAS = [(150, 205, 'I', 1.9, 1.5, 'concreto_muro', False), (236, 392, 'I', 1.4, 1.2, 'i_qpiedra', False), (402, 440, 'D', .8, 1., 'i_qpiedra', False), (482, 540, 'D', 1.5, 1.2, 'i_qpiedra', False)]
    TALUDES = []


def dentro(s, tramos):
    si = np.zeros(len(s), bool)
    for a, b in tramos:
        si |= (s > a) & (s < b)
    return si


def prepara(V, cuenta):
    """Rayas, sardineles y barandas que las fotos no muestran. Donde habia baranda sobre el vacio queda una cerca de alambre."""
    K = type('A', (), {'cerros': True})
    C = ronda.lee_tabla(K, 'choques.bin', 8)
    m = np.c_[(C[:, 0] + C[:, 2]), (C[:, 1] + C[:, 3])] / 200
    s, q = negocios.lugar(V, *m.T)
    riel = (C[:, 6] == 1) & (s > DE) & (s < A) & (np.abs(q) < 7)
    puntos = np.vstack([np.linspace(C[riel, :2] / 100, C[riel, 2:4] / 100, 6).reshape(-1, 2), [[1e9, 1e9]]])
    arbol = cKDTree(puntos)
    R, grava, gris, liso = V.R, V.R['a'].index('grava'), V.R['a'].index('asfalto_gris'), V.R['a'].index('asfalto_liso')
    alambre, linderos = [], []
    for f in V.archivos:
        mallas, nuevas = lee(f), []
        negro = [M['p'][np.unique(M['f'][np.isin(M['l'][M['f'][:, 0]], (liso, gris))])] for M in mallas if M['t'] == 'suelo' and M['k'] == 'a' and len(M['f'])]
        asfalto = cKDTree(np.vstack([*negro, [[1e9, 0, 1e9]]]))
        for M in mallas:
            if not len(M['f']):
                continue
            P = M['p'][M['f']]
            c = P.mean(1)
            s, q = negocios.lugar(V, c[:, 0], c[:, 2])
            capa = M['l'][M['f'][:, 0]]
            n = np.array(R[M['k']])[capa] if M['k'] in R else np.full(len(capa), M['k'])
            y = P[..., 1].max(1) - np.interp(s, V.s, V.y)
            if M['t'] == 'marca':
                raya = (n == 'pal_ext') & dentro(s, SIN_RAYA) & (np.abs(q) < 3.6)
                cuenta['triangulos de raya'] += int(raya.sum())
                # la hojarasca tapaba media calzada: en los bosques se recoge contra el sardinel y en el resto sobra
                hoja = (n == 'hojarasca_via') & (np.abs(q) < 4)
                fuera = hoja & dentro(s, SIN_RAYA)
                v = np.unique(M['f'][hoja & ~fuera & (s > DE) & (s < A)])
                M['f'] = M['f'][~(fuera | raya)]
                if len(v):
                    sv, qv = negocios.lugar(V, M['p'][v, 0], M['p'][v, 2])
                    d = np.sign(qv) * np.maximum(3.3 - np.abs(qv), 0) * .58
                    M['p'] = M['p'].copy()
                    M['p'][v, 0] += d * np.cos(np.interp(sv, V.s, V.h))
                    M['p'][v, 2] += d * np.sin(np.interp(sv, V.s, V.h))
                    cuenta['puntos de hojarasca recogidos'] += len(v)
            if M['t'] == 'cerca':
                riel_ = np.isin(n, ['strada_galv', 'strada_metal', 'baranda']) & (s > DE) & (s < A) & (np.abs(q) < 7.4) & (y < 1.45) & (arbol.query(c[:, [0, 2]])[0] < .45)
                M['f'] = M['f'][~riel_]
                cuenta['triangulos de baranda'] += int(riel_.sum())
                w = np.isin(n, ['corteza']) & (np.abs(q) < 14) & (s > DE - 20) & (s < A + 20)
                alambre.append(c[w][:, [0, 2]])
            if M['t'] == 'suelo' and M['k'] == 'a':
                k = np.unique(M['f'][(capa == liso) & dentro(s, VIEJO) & (np.abs(q) < 4)])
                M['l'] = M['l'].copy()
                M['l'][k] = gris
                cuenta['puntos de asfalto viejo'] += len(k)
            if M['t'] == 'suelo' and M['k'] == 'b':
                k = (n == 'concreto') & dentro(s, VIEJO) & (np.abs(q) < 5)
                # plana: mira arriba y llega hasta el asfalto sin pasar por la cara del sardinel
                N_ = np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0])
                i = np.flatnonzero(k & (np.abs(N_[:, 1]) > .93 * np.linalg.norm(N_, axis=1)))
                plana = np.zeros(len(k), bool)
                acostada = np.abs(N_[:, 1]) > .6 * np.linalg.norm(N_, axis=1)
                if len(i):
                    _, v = np.unique(np.round(P[i].reshape(-1, 3) * 50), axis=0, return_inverse=True)
                    v = v.reshape(-1, 3)
                    w = v.max() + 1
                    G = coo_matrix((np.ones(3 * len(i)), (np.repeat(np.arange(len(i)), 3) + w, v.ravel())), (w + len(i), w + len(i)))
                    grupo = connected_components(G, directed=False)[1][w:]
                    toca = (asfalto.query(P[i].reshape(-1, 3))[0].reshape(-1, 3) < .06).any(1)
                    plana[i] = np.isin(grupo, grupo[toca])
                # la cuneta queda como borde de tierra con pasto, que se puede pisar, y el sardinel como un bordillo de pasto
                for capa_, cual in (('destapado_pasto', k & plana), ('pasto', k & ~plana & (acostada | (DE > 100))), ('asfalto_gris', k & ~plana & ~acostada & (DE < 100))):   # parado, el pasto se pinta como barranco rojizo: la cara queda como el canto del asfalto
                    if cual.any():
                        nueva = dict(M, k='a', f=M['f'][cual], l=np.full(len(M['l']), R['a'].index(capa_)))
                        nuevas.append(nueva)
                if k.any():
                    M['f'] = M['f'][~k]
                    cuenta['triangulos de sardinel'] += int((k & ~plana).sum())
                    cuenta['triangulos de cuneta'] += int((k & plana).sum())
        guarda(f, orillas.une(mallas, nuevas) if nuevas else mallas)
    alambre = cKDTree(np.vstack(alambre))
    # una cerca que ya corria detras de la baranda basta
    sola = riel.copy()
    sola[riel] = alambre.query(m[riel])[0] > 4.2
    # y los potreros llevan la suya si no la tenian
    for a, b, lado, *_ in POTREROS:
        r = 1 if lado == 'D' else -1
        t = np.arange(a, b - 1.9, 2.)
        q0, q1 = [(V.b(u, r) + 1.7) * r for u in (t, t + 2)]
        (x0, _, z0), (x1, _, z1) = V.en(t, q0), V.en(t + 2, q1)
        libre = (alambre.query(np.c_[x0, z0])[0] > 5.5) & ~dentro(t, [(u, v) for u, v, l, *_ in TAPIAS if l == lado])
        linderos.append(np.c_[x0, z0, x1, z1][libre] * 100)
    cuenta['metros de baranda quitados'] = int(np.hypot(*(C[riel, :2] - C[riel, 2:4]).T).sum() / 100)
    tramos = C[sola]
    ronda.deja(K, 'choques.bin', C[~riel], np.ones(int((~riel).sum()), bool))
    return np.vstack([tramos[:, :4], *linderos])


def prados(V, cuenta):
    """cobertura.bin: el paramo pasa a potrero donde las fotos muestran pasto corto, con el borde irregular."""
    raiz = orillas.AQUI.parents[2]
    x0, z0, paso, nx, nz = [float(v) for v in re.search(r'coverMap=\{x:([\d.]+),z:([\d.]+),step:(\d+),nx:(\d+),nz:(\d+)\}', (raiz / 'src/circunvalar/fields.js').read_text()).groups()]
    ruta = raiz / 'public/circunvalar/cerros/cobertura.bin'
    B = np.frombuffer(gzip.decompress(ruta.read_bytes()), np.uint8).reshape(int(nz), int(nx)).copy()
    ruido = gaussian_filter(np.random.default_rng(97).normal(size=(256, 256)), 3, mode='wrap')
    ruido /= np.abs(ruido).max()
    antes = B.copy()
    for a, b, lado, _, ancho in POTREROS:
        s = np.arange(a, min(b, TOPE), 2.)
        for d in np.arange(2, ancho * 2.2, 2.):
            x, _, z = V.en(s, np.full(len(s), d if lado == 'D' else -d))
            i, j = ((x0 - x) // paso).astype(int), ((z0 - z) // paso).astype(int)
            k = (d < ancho * (1.5 + .6 * ruido[j % 256, i % 256])) & np.isin(B[j, i], (1, 2, 3) if d < 9 else (1, 2))
            B[j[k], i[k]] = 0
    cuenta['cuadros de prado'] = int((B != antes).sum())
    ruta.write_bytes(gzip.compress(B.tobytes(), 9, mtime=0))


def cercas(Z, V, tramos, cuenta):
    """Estacones y cuatro cuerdas por donde iba la baranda."""
    c = (tramos[:, :2] + tramos[:, 2:4]) / 200
    s, q = negocios.lugar(V, *c.T)
    for lado in (-1, 1):
        k = np.sign(q) == lado
        o = np.argsort(s[k])
        S, Q = s[k][o], q[k][o]
        for g in np.split(np.arange(len(S)), np.flatnonzero(np.diff(S) > 6) + 1):
            if len(g) < 2 or S[g[-1]] - S[g[0]] < 5:
                continue
            t = np.arange(S[g[0]], S[g[-1]] + .1, 2.6)
            d = np.interp(t, S[g], Q[g])
            P, piso = V.suelo(t, d)
            # una bocacalle o una entrada interrumpe la cerca
            via_ = np.isin(piso, VIAL)
            via_ = np.convolve(via_, np.ones(5), 'same') > 0
            P[:, 1] = np.where(np.isfinite(P[:, 1]), P[:, 1], np.interp(t, V.s, V.y))
            n = (np.stack(V.en(t, d - lado), -1) - P) * [1, 0, 1]
            antes = len(Z.choques)
            n /= np.linalg.norm(n, axis=1)[:, None]
            for h in np.split(np.arange(len(t)), np.flatnonzero(np.diff(via_.astype(int))) + 1):
                if len(h) > 1 and not via_[h[0]]:
                    orillas.ronda.cerca(Z, P[h], n[h], t[h], 1.25)
            cuenta['metros de cerca'] += int(np.ptp(t))
            cuenta['choques de cerca'] += len(Z.choques) - antes


def principal(vias):
    cuenta = collections.Counter()
    F = [f for f in json.load(open(vias))['VER'] if DE - 60 < f[0] < A + 60]
    corto = pathlib.Path(tempfile.mkdtemp()) / 'vias.json'
    corto.write_text(json.dumps(dict(VER=F)))
    V = orillas.patios.Via(corto, 'VER')
    tramos = prepara(V, cuenta)
    prados(V, cuenta)
    K = type('A', (), {'cerros': True})
    G = ronda.lee_tabla(K, 'arboles.bin', 6)
    s, q = negocios.lugar(V, G[:, 0] / 10, G[:, 1] / 10)
    fuera = np.zeros(len(G), bool)
    for a, b, lado, d0, d1 in POTREROS:
        e = q * (1 if lado == 'D' else -1) - 3.3
        fuera |= (s > a) & (s < b) & (e > d0) & (e < d1)
    fuera &= G[:, 3] > 0
    G[fuera, 3] *= -1
    cuenta['arboles de potrero quitados'] = int(fuera.sum())
    ronda.deja(K, 'arboles.bin', G, np.ones(len(G), bool))

    def ademas(Z, V, g, cuenta_):
        cercas(Z, V, tramos, cuenta)
        return autopista.ademas(Z, V, g, cuenta_, types.SimpleNamespace(BARANDAS=[], TALUDES=TALUDES, TAPIAS=TAPIAS, SETOS=SETOS, BOSQUES=BOSQUES))
    orillas.principal(vias, (DE - 20, A), dict(ANDEN=[], CUNETA=[], BOSQUES=BOSQUES, TAPIAS=TAPIAS, SETOS=SETOS, ademas=ademas), 'VER')
    autopista.libres('VER', [(a, b, l, 8.) for a, b, l, *_ in OTROS + POTREROS + CASAS])
    print(dict(cuenta))


if __name__ == '__main__':
    if sys.argv[2:] == ['entrada']:
        entrada()
    principal(sys.argv[1])
