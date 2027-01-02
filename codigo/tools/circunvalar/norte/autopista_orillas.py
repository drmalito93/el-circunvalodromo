"""Cuneta y anden de concreto, tapias de adobe, taludes, barandas y bosques de la via de la Autopista a Guatavita, metros 2100 a 18700 de NOR.

Uso, desde codigo/, una sola vez, al final de todo:
  python3 tools/circunvalar/norte/autopista_orillas.py vias.json && python3 tools/circunvalar/dorso.py vias.json norte arregla
Las tablas se leyeron a ojo en 166 fotos de Mapillary de 2019, una cada 100 m: de donde a donde va cada cosa es aproximado a unos 30 m.
I y D son los costados de quien va a Guatavita. Las piezas son las de guatavita_orillas.py; los taludes, los de calera_calle.py.
"""
import json
import re
import sys

import numpy as np
from scipy.spatial import cKDTree

import calera_calle as calle
import guatavita_orillas as orillas   # deja patios y ronda mirando a norte/
from bordes import alza, lee

patios = orillas.patios
ANDEN = [(2250, 2950, 'I'), (2110, 2950, 'D'), (3440, 4120, 'I'), (3440, 4070, 'D'), (16990, 17860, 'I'), (17560, 18250, 'D')]
CUNETA = [(4125, 4380, 'I'), (4460, 4760, 'I'), (4870, 4980, 'I'), (5640, 6080, 'I'), (6270, 7140, 'I'), (7270, 7560, 'I'), (8770, 9760, 'I'), (10150, 10240, 'I'),
          (10300, 10560, 'I'), (11670, 11860, 'I'), (12560, 12740, 'I'), (13180, 13330, 'I'), (13380, 13830, 'I'), (13870, 13960, 'I'), (14160, 14260, 'I'),
          (14480, 14690, 'I'), (15100, 15460, 'I'), (15580, 15680, 'I'), (16260, 16630, 'I'), (16680, 16985, 'I'),
          (4170, 4240, 'D'), (4480, 4560, 'D'), (11080, 11150, 'D'), (15580, 15660, 'D'), (15760, 15860, 'D'), (16080, 16260, 'D'), (16680, 17330, 'D')]
# de, a, costado, clase, metros desde el asfalto, alto, filas
BOSQUES = [
    (2470, 2560, 'I', 'acacia', 7, 9, 1), (2595, 2620, 'I', 'pino', 12, 10, 1), (2660, 2740, 'I', 'acacia', 6, 9, 1), (3480, 3540, 'I', 'acacia', 9, 9, 1),
    (3540, 3640, 'D', 'acacia', 9, 10, 1), (3690, 3730, 'D', 'euc', 9, 12, 1), (3960, 4030, 'I', 'acacia', 9, 9, 1), (4100, 4106, 'I', 'pino', 9, 11, 1),
    (4100, 4180, 'D', 'acacia', 9, 8, 1), (4270, 4360, 'D', 'acacia', 9, 10, 1), (4420, 4450, 'I', 'acacia', 9, 7, 1), (4420, 4560, 'D', 'acacia', 9, 8, 1),
    (4700, 4720, 'I', 'cipres', 12, 9, 1), (4700, 4790, 'D', 'euc', 10, 14, 2), (4790, 4880, 'D', 'euc', 9, 16, 2), (4800, 4840, 'I', 'cipres', 12, 10, 1),
    (4870, 5120, 'I', 'acacia', 6, 9, 2), (4880, 4960, 'D', 'acacia', 6, 10, 2), (5030, 5160, 'D', 'acacia', 5.5, 10, 2), (5190, 5290, 'D', 'euc', 9, 14, 2),
    (5290, 5620, 'D', 'acacia', 6, 11, 2), (5380, 5480, 'I', 'acacia', 8, 8, 1), (5490, 5700, 'I', 'acacia', 5.5, 11, 2), (5640, 5700, 'D', 'acacia', 6, 8, 1),
    (5740, 5860, 'I', 'acacia', 8, 11, 1), (5880, 6080, 'I', 'acacia', 6, 10, 2), (5880, 6080, 'D', 'acacia', 7, 9, 1), (6100, 6260, 'D', 'acacia', 6, 10, 1),
    (6280, 6650, 'I', 'acacia', 5.5, 10, 2), (6280, 6390, 'D', 'acacia', 8, 8, 1), (6390, 6990, 'D', 'acacia', 6, 10, 2), (6650, 6720, 'I', 'acacia', 7, 7, 1),
    (7000, 7080, 'D', 'acacia', 9, 7, 1), (7160, 7260, 'D', 'acacia', 7, 11, 1), (7190, 7230, 'I', 'acacia', 7, 8, 1), (7290, 7600, 'I', 'acacia', 7, 8, 1),
    (7390, 7560, 'D', 'acacia', 7, 8, 1), (7590, 7760, 'I', 'acacia', 6, 9, 2), (7600, 7800, 'D', 'acacia', 6, 10, 1), (7800, 7960, 'D', 'acacia', 6.5, 12, 2),
    (7820, 7960, 'I', 'acacia', 7, 9, 1), (7960, 8080, 'D', 'cipres', 8, 12, 1), (8190, 8290, 'I', 'pino', 6, 13, 2), (8190, 8300, 'D', 'acacia', 9, 7, 1),
    (8290, 8380, 'I', 'euc', 8, 17, 3), (8390, 8560, 'I', 'acacia', 6, 10, 2), (8390, 8480, 'D', 'acacia', 7, 9, 1), (8490, 8560, 'D', 'euc', 8, 12, 1),
    (8560, 8700, 'D', 'euc', 7, 18, 2), (8630, 8760, 'I', 'euc', 7, 15, 2), (8740, 8790, 'D', 'acacia', 7, 11, 1), (8880, 9160, 'I', 'acacia', 6, 11, 2),
    (8900, 9120, 'D', 'acacia', 6, 10, 2), (9340, 9460, 'I', 'acacia', 7, 8, 1), (9390, 9580, 'D', 'acacia', 6, 9, 1), (9640, 9700, 'I', 'acacia', 9, 7, 1),
    (9760, 9870, 'I', 'cipres', 6, 10, 1), (9820, 9870, 'D', 'acacia', 7, 7, 1), (9895, 9920, 'I', 'acacia', 9, 11, 1), (9980, 10440, 'D', 'euc', 12, 13, 2),
    (10100, 10290, 'I', 'acacia', 7, 12, 2), (10450, 10550, 'I', 'acacia', 6, 9, 1), (10480, 10550, 'D', 'acacia', 6, 9, 1), (10560, 10680, 'I', 'euc', 7, 15, 2),
    (10560, 10680, 'D', 'pino', 12, 10, 1), (10690, 10760, 'I', 'cipres', 9, 9, 1), (10770, 10860, 'D', 'euc', 6.5, 15, 2), (11030, 11240, 'I', 'acacia', 8, 7, 1),
    (11160, 11480, 'D', 'acacia', 6, 10, 2), (11280, 11340, 'I', 'pino', 12, 7, 1), (11380, 11430, 'I', 'euc', 8, 12, 1), (11470, 11580, 'I', 'euc', 7, 16, 2),
    (11480, 11700, 'D', 'acacia', 8, 7, 1), (11600, 11860, 'I', 'acacia', 8, 8, 2), (11780, 11900, 'D', 'acacia', 7, 11, 1), (11880, 12060, 'I', 'euc', 8, 15, 2),
    (11990, 12060, 'D', 'cipres', 10, 11, 1), (12060, 12250, 'I', 'euc', 7, 14, 2), (12160, 12440, 'D', 'acacia', 9, 9, 2), (12260, 12330, 'I', 'cipres', 8, 12, 1),
    (12390, 12540, 'I', 'acacia', 6, 9, 1), (12490, 12530, 'D', 'pino', 8, 9, 1), (12690, 12760, 'I', 'euc', 12, 10, 1), (12700, 12960, 'D', 'acacia', 6, 10, 2),
    (12760, 12960, 'I', 'euc', 11, 16, 2), (12980, 13480, 'D', 'acacia', 6, 11, 2), (13490, 13620, 'I', 'acacia', 6, 8, 1), (13480, 13560, 'D', 'acacia', 6, 10, 2),
    (13570, 13680, 'D', 'pino', 6, 10, 1), (13680, 13800, 'I', 'acacia', 8, 7, 1), (13680, 13860, 'D', 'cipres', 6.5, 14, 2), (13860, 13980, 'D', 'pino', 6, 10, 1),
    (13900, 14060, 'I', 'euc', 8, 11, 1), (14120, 14480, 'D', 'cipres', 6.5, 14, 2), (14180, 14340, 'I', 'acacia', 9, 7, 1), (14390, 14440, 'I', 'euc', 12, 10, 1),
    (14480, 14860, 'I', 'acacia', 6, 10, 2), (14560, 14690, 'D', 'acacia', 7, 9, 1), (14780, 14960, 'D', 'acacia', 7, 10, 1), (14870, 15120, 'I', 'acacia', 6, 12, 2),
    (14990, 15090, 'D', 'pino', 7, 10, 1), (15100, 15360, 'D', 'acacia', 6, 12, 2), (15120, 15360, 'I', 'acacia', 6, 11, 2), (15380, 15460, 'D', 'euc', 12, 13, 3),
    (15400, 15600, 'I', 'acacia', 6, 12, 2), (15600, 15740, 'I', 'acacia', 6, 11, 2), (15660, 15860, 'D', 'acacia', 6, 12, 2), (16000, 16060, 'D', 'euc', 7, 15, 2),
    (16080, 16360, 'D', 'acacia', 7, 10, 2), (16290, 16330, 'I', 'acacia', 7, 9, 1), (16380, 16460, 'I', 'euc', 6, 11, 2), (16390, 16460, 'D', 'euc', 8, 13, 1),
    (16480, 16580, 'I', 'acacia', 8, 9, 1), (16500, 16690, 'D', 'acacia', 9, 7, 1), (16730, 16736, 'I', 'acacia', 12, 10, 1), (16780, 16980, 'D', 'acacia', 8, 9, 1),
    (16980, 17110, 'D', 'euc', 9, 13, 2), (17080, 17140, 'I', 'pino', 15, 6, 1), (17120, 17290, 'D', 'acacia', 8, 12, 2), (17190, 17620, 'I', 'acacia', 7, 10, 2),
    (17380, 17480, 'D', 'euc', 12, 8, 1), (17620, 17700, 'D', 'acacia', 8, 7, 1)]
# de, a, costado, alto, metros desde el asfalto, textura, con teja
TAPIAS = [(2190, 2260, 'D', 1.4, 5, 'grava', False), (2290, 2400, 'D', 2.2, 5, 'grava', True), (2885, 2990, 'D', 1.9, 4, 'i_cal', False),
          (3440, 3680, 'D', 2.4, 4.6, 'grava', True), (3470, 3620, 'I', 1.8, 5, 'grava', False), (3690, 3770, 'D', 1.2, 4.8, 'grava', False),
          (3780, 3850, 'I', 1.6, 5, 'grava', False), (3880, 3975, 'I', 1.7, 4.8, 'lad_ocr', False), (3985, 4065, 'I', 1.8, 5.5, 'i_rocre', False),
          (4000, 4080, 'D', 2., 5.5, 'grava', True), (4095, 4260, 'D', 1.7, 5, 'grava', False), (4275, 4385, 'D', 1.7, 5, 'panete', False),
          (4480, 4530, 'I', 1.7, 6, 'lad_osc', False), (6170, 6260, 'I', 2.3, 2.4, 'i_rocre', False), (9590, 9685, 'D', 1.9, 5, 'lad_osc', True),
          (9885, 9960, 'I', 3.2, 4, 'grava', True), (10680, 10745, 'I', 1.6, 7, 'i_rocre', False), (12590, 12625, 'I', 1.7, 6.5, 'lad_ocr', False),
          (12680, 12785, 'I', 2., 7, 'grava', True), (12795, 12960, 'I', 1.3, 7, 'lad_ocr', False), (13385, 13480, 'I', 1.2, 6, 'i_cal', False),
          (17090, 17180, 'D', 2., 5, 'grava', True), (17300, 17490, 'D', 2.2, 7, 'grava', True)]
# de, a, costado, alto, metros desde el asfalto, fondo
SETOS = [(2205, 2300, 'I', 2., 6, 1.2), (2580, 2640, 'I', 1.4, 5.5, 1.2), (4790, 4840, 'I', 2., 7, 1.2), (9625, 9725, 'I', 2.5, 6.5, 1.4), (9700, 9810, 'D', 2.5, 7, 1.4),
         (10380, 10440, 'I', 2., 6, 1.2), (12590, 12690, 'D', 1.7, 5.5, 1.2), (14375, 14470, 'I', 1.8, 9, 1.2)]
# de, a, costado, alto, cuanto se recuesta por metro de alto, textura
TALUDES = [(5735, 5795, 'I', 3, .5, 'grava'), (6060, 6165, 'I', 9, .45, 'grava'), (6960, 7120, 'I', 5, .5, 'grava'), (7370, 7450, 'I', 3.5, .6, 'grava'),
           (8765, 8865, 'I', 8, .3, 'grava'), (8795, 8875, 'D', 5, .5, 'grava'), (9260, 9335, 'I', 3.5, .5, 'grava'), (11675, 11765, 'I', 3.2, .35, 'grava'),
           (14370, 14475, 'I', 1.6, .6, 'grava'), (14700, 14775, 'D', 2, .7, 'grava'), (15585, 15655, 'D', 4, .5, 'grava')]
BARANDAS = [(5180, 5290, 'D'), (6115, 6185, 'D'), (7150, 7265, 'D'), (7150, 7210, 'I'), (7290, 7375, 'D'), (7590, 7655, 'D'), (7970, 8085, 'D'), (8180, 8420, 'D'),
            (8590, 8745, 'D'), (9195, 9285, 'D'), (11780, 11865, 'D'), (14110, 14170, 'D'), (14190, 14305, 'D'), (14985, 15095, 'D'), (15995, 16085, 'D'),
            (16020, 16135, 'I'), (16395, 16480, 'D'), (16690, 16795, 'D'), (16985, 17045, 'D')]


def baranda(Z, V, de, a, lado, puestas, cuenta):
    """Defensa de lamina en W con sus postes. No se repite donde el mapa ya tiene una."""
    s, P, n, ok = orillas.libre(V, de, a, lado, 1.25, 2.)
    ok &= ~(np.hypot(P[:, None, 0] - puestas[None, :, 0], P[:, None, 2] - puestas[None, :, 1]).min(1) < 2.5)
    for i in patios.seguidos(ok, 5):
        p, u, t = P[i], n[i], s[i]
        baja = np.zeros(len(t))
        baja[[0, -1]] = -.42   # la punta se entierra
        perfil = [(.45, 0.), (.53, .07), (.6, 0.), (.68, .07), (.76, 0.)]
        for cara in (1, -1):
            for (h0, o0), (h1, o1) in zip(perfil, perfil[1:]):
                A, B = alza(p + u * (o0 + .01 * cara), h0 + baja), alza(p + u * (o1 + .01 * cara), h1 + baja)
                Z.cinta(A, B, t / 3, h0 / 1.2, h1 / 1.2, u * cara + np.array([0, .5 if o0 > o1 else -.4, 0]) * cara, 'strada_galv', 'cerca')
        for j in range(1, len(t) - 1, 2):
            e = p[j] - u[j] * .09
            d = (p[j] - p[j - 1])[[0, 2]]
            Z.caja(e[[0, 2]], d / np.hypot(*d), .1, .1, e[1] - .3, e[1] + .74, 'strada_galv')
        Z.choque(p, .8, 1)
        cuenta['metros de baranda'] += int(np.ptp(t))


def rayas(V, m, cuenta):
    """La doble amarilla y los bordes blancos de las calles de Sesquile y Guatavita: la misma lamina del resto de la via, en vez del asfalto liso."""
    if m['t'] != 'suelo' or m['k'] != 'a':
        return
    liso, rayado = V.R['a'].index('asfalto_liso'), V.R['a'].index('asfalto_choachi')
    eje = cKDTree(np.c_[V.x, V.z])
    i = (m['l'] == liso) & (eje.query(m['p'][:, [0, 2]])[0] < 6)
    m['l'] = np.where(i, rayado, m['l'])
    cuenta['vertices con rayas'] += int(i.sum())


def ademas(Z, V, g, cuenta, T=None):
    T = T or sys.modules[__name__]
    galv = np.array([i for i, n in enumerate(V.R['b']) if n == 'strada_galv'])
    puestas = [np.full((1, 2), 1e9)]
    for f in V.archivos:
        for m in lee(f):
            if m['k'] == 'b' and m['t'] == 'cerca' and len(m['f']):
                q = m['p'][m['f'][np.isin(m['l'][m['f'][:, 0]], galv)]]
                puestas.append(q.mean(1)[:, [0, 2]][np.ptp(q[..., 1], 1) < .4])
    puestas = np.vstack(puestas)
    for t in T.BARANDAS:
        baranda(Z, V, *t, puestas, cuenta)
    limpio = []
    for de, a, lado, alto, recuesta, piel in T.TALUDES:
        calle.talud(Z, V, de, a, lado, alto, recuesta, piel, g, cuenta, aspero=True)
        limpio.append((de, a, lado, 1, 3 + recuesta * alto))
    limpio += [(de, a, lado, 0, d) for de, a, lado, _, d, *_ in T.TAPIAS + T.SETOS] + [(de, a, lado, 0, 3.5) for de, a, lado in T.BARANDAS]
    limpio += [(de, a, lado, 0, d - 1.5) for de, a, lado, _, d, *_ in T.BOSQUES]
    puntos = []
    for de, a, lado, d0, d1 in limpio:
        s = np.arange(de, a + .1, 2.)
        b = V.b(s, 1 if lado == 'D' else -1)
        for d in np.arange(d0, min(d1, 7), 1.5):
            x, _, z = V.en(s, (b + d) * (1 if lado == 'D' else -1))
            puntos.append(np.c_[x, z])
    return np.vstack(puntos)


def despeja():
    """Donde fields.js no debe sembrar matas: hasta que distancia, delante de andenes, tapias, setos, barandas y taludes de los tres tramos."""
    import guasca_cuchilla
    filas = []
    for T in (sys.modules[__name__], orillas, guasca_cuchilla):
        filas += [(a, b, l, 3) for a, b, l in T.ANDEN] + [(a, b, l, d + 1.5) for a, b, l, _, d, *_ in T.TAPIAS + T.SETOS]
    for T in (sys.modules[__name__], guasca_cuchilla):
        filas += [(a, b, l, 3.5) for a, b, l in T.BARANDAS] + [(a, b, l, 2.5 + r * h) for a, b, l, h, r, _ in T.TALUDES]
    libres('NOR', filas)


def libres(via, filas):
    """Reescribe en orillas.js los tramos de una via y deja los de las demas."""
    ruta = orillas.AQUI.parents[2] / 'src/circunvalar/orillas.js'
    T = {v: json.loads(x) for v, x in re.findall(r'(\w+):(\[\[.*?\]\])', ruta.read_text())}
    T[via] = [[a, b, 1 if l == 'D' else -1, round(d, 1)] for a, b, l, d in sorted(filas)]
    texto = '// Lo escriben autopista_orillas.py y choachi_orillas.py: metros de la via, costado y distancia al asfalto sin matas.\n'
    ruta.write_text(texto + 'export const openSides={' + ',\n  '.join(v + ':' + json.dumps(x, separators=(',', ':')) for v, x in T.items()) + '}\n')


if __name__ == '__main__':
    despeja()
    orillas.principal(sys.argv[1], (2000, 18750), dict(ANDEN=ANDEN, CUNETA=CUNETA, BOSQUES=BOSQUES, TAPIAS=TAPIAS, SETOS=SETOS, ademas=ademas, malla=rayas, sin_cerca=[(a, b, l, d) for a, b, l, _, d, *_ in TAPIAS]))
