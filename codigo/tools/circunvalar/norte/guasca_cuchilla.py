"""Arboles, setos, tapias, taludes de roca y monte andino de la via de Guasca a La Cuchilla, metros 31100 a 43370 de NOR.

Uso, desde codigo/, una sola vez, al final de todo:
  python3 tools/circunvalar/norte/guasca_cuchilla.py vias.json && python3 tools/circunvalar/dorso.py vias.json norte arregla
Las tablas se leyeron a ojo en 211 fotos de Mapillary: 134 de 2019 mirando a La Cuchilla y 77 de 2017 mirando a Guasca. De donde a donde va
cada cosa es aproximado a unos 30 m. Entre 31700 y 32150, y entre 38240 y 38540, no hay fotos.
I y D son los costados de quien va a La Cuchilla. Las piezas son las de guatavita_orillas.py y calera_calle.py.
"""
import gzip
import json
import re
import sys

import numpy as np
from scipy.ndimage import gaussian_filter

import autopista_orillas as autopista   # deja patios y ronda mirando a norte/

orillas, calle = autopista.orillas, autopista.calle
orillas.CLASES['monte'] = ((96, 97, 98, 99, 100, 101, 64, 65, 70, 76), 3.2, 1.2)   # bosque andino bajo y cerrado: arbustos grandes y arbolitos
ANDEN, CUNETA = [], []
# de, a, costado, clase, metros desde el asfalto, alto, filas
BOSQUES = [
    (31190, 31196, 'I', 'cipres', 7, 9, 1), (31230, 31290, 'I', 'acacia', 7, 9, 1), (31250, 31300, 'D', 'euc', 7, 11, 1), (31310, 31400, 'D', 'acacia', 6.5, 10, 1),
    (31400, 31475, 'D', 'cipres', 6, 13, 2), (31440, 31446, 'I', 'euc', 9, 13, 1), (31490, 31510, 'I', 'acacia', 7, 10, 1), (32150, 32190, 'I', 'cipres', 7, 8, 1),
    (32360, 32400, 'I', 'pino', 9, 10, 1), (32440, 32480, 'I', 'euc', 6, 13, 2), (32480, 32540, 'I', 'cipres', 9, 8, 1), (32560, 32640, 'I', 'acacia', 7, 11, 1),
    (32590, 32760, 'D', 'acacia', 7, 7, 1), (32620, 32700, 'I', 'cipres', 6, 13, 1), (32800, 32870, 'D', 'acacia', 7, 8, 1), (32880, 32970, 'I', 'acacia', 6, 7, 1),
    (32990, 33030, 'D', 'acacia', 7, 9, 1), (33050, 33100, 'D', 'cipres', 6, 14, 2), (33040, 33080, 'I', 'acacia', 8, 5, 1), (33100, 33180, 'D', 'acacia', 7, 6, 1),
    (33180, 33250, 'D', 'pino', 7, 6, 1), (33240, 33330, 'D', 'acacia', 7, 8, 1), (33280, 33440, 'I', 'acacia', 7, 8, 1), (33450, 33580, 'D', 'acacia', 7, 7, 1),
    (33460, 33510, 'I', 'acacia', 9, 5, 1), (33600, 33690, 'I', 'acacia', 6, 5, 1), (33690, 33760, 'I', 'acacia', 6, 11, 2), (33740, 33800, 'D', 'acacia', 7, 8, 1),
    (33760, 33870, 'I', 'acacia', 6, 9, 2), (33800, 33870, 'D', 'euc', 14, 13, 1), (33870, 33990, 'D', 'acacia', 7, 7, 1), (33880, 33990, 'I', 'acacia', 7, 7, 1),
    (34000, 34100, 'I', 'acacia', 6, 10, 2), (34010, 34140, 'D', 'acacia', 6, 11, 2), (34110, 34180, 'I', 'acacia', 6, 7, 1), (34150, 34260, 'D', 'acacia', 6.5, 6, 1),
    (34180, 34420, 'I', 'acacia', 5.5, 12, 3), (34350, 34440, 'I', 'euc', 8, 15, 2), (34420, 34600, 'D', 'acacia', 7, 10, 1), (34480, 34630, 'I', 'euc', 7.5, 15, 2),
    (34600, 34690, 'D', 'cipres', 7, 13, 1), (34640, 34700, 'I', 'acacia', 6.5, 12, 2), (34740, 34790, 'D', 'acacia', 8, 9, 1), (34790, 34870, 'I', 'acacia', 7, 7, 1),
    (34880, 35090, 'I', 'acacia', 6, 11, 2), (34940, 35060, 'D', 'euc', 8, 13, 1), (35000, 35060, 'D', 'acacia', 6, 6, 2), (35090, 35180, 'I', 'euc', 6.5, 14, 2),
    (35130, 35170, 'D', 'acacia', 6.5, 9, 1), (35170, 35270, 'I', 'acacia', 6, 9, 2), (35240, 35430, 'D', 'acacia', 6.5, 8, 2), (35340, 35360, 'I', 'euc', 7, 10, 1),
    (35430, 35480, 'I', 'acacia', 7, 7, 1), (35480, 35600, 'I', 'euc', 6, 14, 2), (35530, 35565, 'D', 'acacia', 7, 10, 1), (35600, 35640, 'I', 'cipres', 7, 10, 1),
    (35640, 35710, 'D', 'acacia', 8, 7, 1), (35660, 35700, 'I', 'acacia', 7, 8, 1), (35700, 35760, 'I', 'pino', 7, 9, 1), (35750, 35860, 'I', 'acacia', 6, 13, 2),
    (35760, 35850, 'D', 'acacia', 6, 7, 2), (35920, 35990, 'I', 'cipres', 8, 9, 1), (35940, 35975, 'D', 'euc', 9, 14, 1), (35980, 36060, 'I', 'cipres', 6, 14, 2),
    (36040, 36090, 'D', 'acacia', 7, 9, 1), (36060, 36100, 'I', 'pino', 7, 12, 1), (36120, 36180, 'D', 'acacia', 7, 7, 1), (36140, 36150, 'I', 'euc', 9, 15, 1),
    (36200, 36290, 'D', 'acacia', 8, 6, 1), (36400, 36470, 'I', 'acacia', 6.5, 11, 1), (36490, 36530, 'D', 'acacia', 7, 8, 1), (36500, 36700, 'I', 'acacia', 14, 7, 1),
    (36600, 36620, 'D', 'cipres', 7, 11, 1), (36700, 36780, 'D', 'cipres', 6, 14, 2), (36790, 36830, 'D', 'acacia', 7, 7, 1), (36850, 36910, 'D', 'acacia', 7, 11, 1),
    (36900, 36970, 'I', 'acacia', 8, 6, 1), (36910, 37060, 'D', 'acacia', 7, 8, 1), (37040, 37110, 'I', 'acacia', 7, 8, 1), (37065, 37085, 'D', 'euc', 7, 13, 1),
    (37130, 37260, 'D', 'euc', 7, 15, 2), (37270, 37430, 'D', 'euc', 6, 17, 2), (37270, 37430, 'I', 'acacia', 7, 7, 1), (37440, 37600, 'D', 'acacia', 7, 9, 1),
    (37440, 37600, 'I', 'acacia', 7, 8, 1), (37600, 37700, 'I', 'acacia', 6.5, 9, 2), (37600, 37690, 'D', 'euc', 7, 14, 1), (37690, 37780, 'I', 'cipres', 6, 13, 2),
    (37720, 37790, 'D', 'pino', 7, 12, 2), (37780, 37860, 'I', 'pino', 7, 13, 2), (37800, 37860, 'D', 'euc', 7, 14, 2), (37860, 37920, 'I', 'acacia', 6, 12, 1),
    (37860, 37950, 'D', 'pino', 7, 11, 2), (37950, 38060, 'I', 'pino', 7, 8, 1), (37950, 38060, 'D', 'cipres', 7, 9, 1), (38060, 38240, 'D', 'cipres', 6, 14, 2),
    (38090, 38220, 'I', 'pino', 6, 12, 2), (38240, 38400, 'D', 'pino', 7, 13, 2), (38400, 38540, 'D', 'acacia', 8, 8, 1), (38560, 38660, 'I', 'euc', 9, 12, 1),
    (38570, 38605, 'D', 'acacia', 7, 11, 1), (38610, 38650, 'D', 'cipres', 7, 14, 1), (38670, 38780, 'I', 'euc', 8, 15, 1), (38690, 38730, 'D', 'pino', 7, 12, 1),
    (38740, 38800, 'D', 'acacia', 7, 12, 1), (38830, 38940, 'D', 'acacia', 7, 8, 2), (38890, 38960, 'I', 'acacia', 6, 7, 1), (38980, 39060, 'D', 'acacia', 7, 8, 1),
    (39020, 39060, 'I', 'cipres', 7, 11, 1), (39060, 39110, 'I', 'acacia', 6, 7, 2), (39110, 39270, 'I', 'acacia', 6, 12, 2), (39150, 39200, 'D', 'pino', 7, 11, 1),
    (39210, 39270, 'D', 'pino', 6, 14, 2), (39350, 39480, 'I', 'pino', 7, 9, 2), (39480, 39600, 'I', 'acacia', 7, 8, 1), (40390, 40470, 'I', 'acacia', 7, 8, 1),
    (40390, 40560, 'D', 'acacia', 7, 9, 2), (40600, 40720, 'D', 'acacia', 7, 8, 2), (40690, 40880, 'I', 'cipres', 6, 13, 2), (42190, 42245, 'I', 'pino', 8, 9, 3),
    (42860, 42940, 'D', 'acacia', 7, 7, 2), (43215, 43265, 'D', 'acacia', 7, 11, 1),
    # el monte que cierra los dos costados desde la subida hasta el alto
    (39280, 40020, 'D', 'monte', 4.6, 6, 4), (40060, 40210, 'D', 'monte', 4.6, 5.5, 4), (40260, 40400, 'D', 'monte', 4.6, 5.5, 4), (40560, 40900, 'D', 'monte', 4.6, 5.5, 3),
    (40900, 41200, 'D', 'monte', 5, 4.5, 3), (41250, 41390, 'D', 'monte', 5, 4, 3), (41430, 41510, 'D', 'monte', 5, 4.5, 3), (41600, 41680, 'D', 'monte', 5, 4, 3),
    (41730, 42040, 'D', 'monte', 5, 5, 3), (42190, 42300, 'D', 'monte', 6, 3.5, 2), (42300, 42860, 'D', 'monte', 6, 3.4, 2), (42940, 43220, 'D', 'monte', 5, 6, 3),
    (43260, 43370, 'D', 'monte', 5.5, 4.5, 2), (39280, 39700, 'I', 'monte', 5, 5, 2), (39700, 40690, 'I', 'monte', 5, 4.2, 2), (40880, 42190, 'I', 'monte', 5.5, 3.5, 2),
    (42245, 42480, 'I', 'monte', 5, 4.6, 3), (42480, 43370, 'I', 'monte', 6, 3.2, 2)]
# de, a, costado, alto, metros desde el asfalto, textura, con teja
TAPIAS = [(31655, 31700, 'D', 1.7, 5, 'grava', False), (32205, 32250, 'I', 1.9, 5, 'eternit', False), (32370, 32420, 'D', 1.8, 7, 'lad_ocr', False),
          (33690, 33760, 'D', 1.9, 5, 'tela_verde', False), (34285, 34360, 'D', 3.2, 6, 'panete', True), (34890, 35000, 'D', 1.7, 4.6, 'piedra', False)]
# de, a, costado, alto, metros desde el asfalto, fondo
SETOS = [(33095, 33260, 'I', 2.6, 5, 1.4), (34470, 34625, 'I', 2.8, 4.6, 1.5)]
# de, a, costado, alto, cuanto se recuesta por metro de alto, textura
TALUDES = [(31095, 31145, 'I', 2.6, .6, 'grava'), (31095, 31160, 'D', 2.6, .7, 'grava'), (40015, 40065, 'D', 6, .3, 'roca'), (40205, 40265, 'D', 7, .3, 'roca'),
           (41195, 41255, 'D', 8, .16, 'roca'), (41385, 41435, 'D', 6, .25, 'roca'), (41505, 41605, 'D', 8, .22, 'roca'), (41675, 41735, 'D', 8, .2, 'roca'),
           (42035, 42095, 'D', 6, .3, 'roca'), (42115, 42195, 'D', 5, .5, 'roca')]
# el monte tapa las puntas de cada corte de roca y cuelga por encima
for _de, _a, _lado, _, _, _piel in TALUDES:
    if _piel == 'roca':
        BOSQUES += [(_de - 8, _de + 9, _lado, 'monte', 3.4, 3.4, 1), (_a - 9, _a + 8, _lado, 'monte', 3.4, 3.4, 1), (_de, _a, _lado, 'monte', 6, 3.2, 2)]
BARANDAS = []
# de, a, costado, hasta que distancia del eje el suelo es de bosque y no de potrero o paramo
MONTE = [(39280, 42200, 'D', 75), (39280, 42200, 'I', 48), (42200, 43370, 'D', 30), (42200, 43370, 'I', 26)]


def cubre(V, cuenta):
    """cobertura.bin, en cuadros de 4 m: potrero y paramo pasan a bosque donde las fotos muestran monte cerrado, con el borde irregular."""
    norte = orillas.AQUI.parents[2] / 'public/circunvalar/norte/cobertura.bin'
    a = json.loads(re.search(r'export const cover=(\{.*?\})', (orillas.AQUI.parents[2] / 'src/circunvalar/norte.js').read_text())[1])
    B = np.frombuffer(gzip.decompress(norte.read_bytes()), np.uint8).reshape(a['nz'], a['nx']).copy()
    ruido = gaussian_filter(np.random.default_rng(431).normal(size=(256, 256)), 3, mode='wrap')
    ruido /= np.abs(ruido).max()
    for de, hasta, lado, ancho in MONTE:
        s = np.arange(de, hasta, 2.)
        for d in np.arange(5, ancho * 1.5, 2.):
            x, _, z = V.en(s, np.full(len(s), d if lado == 'D' else -d))
            i, j = ((a['x'] - x) // a['step']).astype(int), ((a['z'] - z) // a['step']).astype(int)
            k = (d < ancho * (1 + .5 * ruido[j % 256, i % 256])) & np.isin(B[j, i], (0, 2))
            B[j[k], i[k]] = 1
            cuenta['cuadros de monte'] += len(set(zip(j[k], i[k])))
    norte.write_bytes(gzip.compress(B.tobytes(), 9, mtime=0))


def ademas(Z, V, g, cuenta):
    cubre(V, cuenta)
    return autopista.ademas(Z, V, g, cuenta, sys.modules[__name__])


if __name__ == '__main__':
    autopista.despeja()
    orillas.principal(sys.argv[1], (31050, 43420), dict(ANDEN=ANDEN, CUNETA=CUNETA, BOSQUES=BOSQUES, TAPIAS=TAPIAS, SETOS=SETOS, ademas=ademas, sin_cerca=[(a, b, l, d) for a, b, l, _, d, *_ in TAPIAS + SETOS]))
