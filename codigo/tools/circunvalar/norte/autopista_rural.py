"""Autopista Norte de La Caro a Sesquile (TCN y TCS): lo que hay a los lados segun 320 fotos de 2024 y 2025, una cada 170 a 300 m.

Uso, desde codigo/, una sola vez, despues de estaciones.py y antes de dorso.py:
  python3 tools/circunvalar/norte/autopista_rural.py vias.json && python3 tools/circunvalar/dorso.py vias.json arregla tocancipa
Pone bosques, cortes de tierra, setos, cerramientos y los arboles y ciruelos rojos del separador. Los metros son aproximados a unos 80 m.
I y D son los costados de quien avanza por cada calzada: D es la orilla de afuera; el separador (I) se llena solo desde TCN.
"""
import pathlib
import sys
import types

import numpy as np
from scipy.spatial import cKDTree

AQUI = pathlib.Path(__file__).resolve().parent
sys.path[:0] = [str(AQUI), str(AQUI.parent)]
import autopista_orillas as autopista  # noqa: E402
import guasca_cuchilla  # noqa: E402,F401  (la clase 'monte')
import guatavita_orillas as orillas  # noqa: E402
import patios  # noqa: E402
import ronda  # noqa: E402
from mundo import CERROS  # noqa: E402

patios.CERROS = ronda.CERROS = CERROS.parent / 'tocancipa'
orillas.CLASES['monte'] = (orillas.CLASES['monte'][0], 3.8, 1.25)
orillas.CLASES['ciruelo'] = ((125,), 7.5, 1.1)   # 125: ciruelo de hoja roja, ver scene.js
orillas.CLASES['bola'] = ((99, 101), 14, 1.05)   # arbustos redondos, sueltos

# de, a, costado, clase, metros desde la berma, alto, filas
NORTE = [
    (690, 860, 'D', 'euc', 6, 18, 3), (1180, 1330, 'D', 'mixto', 6, 12, 2), (1330, 1480, 'D', 'acacia', 12, 9, 2), (1540, 1680, 'D', 'mixto', 6, 11, 2), (1700, 1800, 'D', 'monte', 5, 5, 2),
    (2210, 2330, 'D', 'euc', 8, 14, 2), (2690, 2790, 'D', 'cipres', 8, 11, 1), (2890, 3180, 'D', 'monte', 6, 7, 2), (3220, 3330, 'D', 'monte', 9, 5, 1), (3760, 3870, 'D', 'acacia', 7, 9, 1),
    (3880, 4000, 'D', 'acacia', 6, 9, 2), (4940, 5040, 'D', 'euc', 10, 12, 2), (5280, 5400, 'D', 'monte', 8, 6, 2), (5460, 5760, 'D', 'acacia', 7, 7, 2), (5780, 5960, 'D', 'euc', 6, 14, 2),
    (5980, 6080, 'D', 'monte', 7, 6, 2), (6120, 6280, 'D', 'euc', 7, 13, 2), (6290, 6420, 'D', 'monte', 8, 5, 2), (6480, 6620, 'D', 'monte', 7, 7, 2), (7470, 7640, 'D', 'euc', 9, 12, 2),
    (7650, 7800, 'D', 'monte', 8, 5, 2), (8190, 8330, 'D', 'euc', 6, 16, 2), (8330, 8460, 'D', 'acacia', 14, 12, 2), (8480, 8620, 'D', 'euc', 9, 13, 1), (8700, 8800, 'D', 'mixto', 14, 10, 2),
    (8980, 9130, 'D', 'mixto', 8, 13, 3), (9180, 9330, 'D', 'mixto', 8, 12, 2), (9380, 9460, 'D', 'monte', 9, 6, 2), (9500, 9660, 'D', 'acacia', 8, 9, 2), (9740, 9800, 'D', 'pino', 9, 10, 2),
    (9900, 9990, 'D', 'cipres', 10, 12, 1), (10030, 10180, 'D', 'acacia', 7, 12, 3), (10200, 10330, 'D', 'cipres', 7, 12, 1), (10340, 10420, 'D', 'mixto', 8, 12, 2), (10560, 10700, 'D', 'euc', 14, 12, 2),
    (11060, 11180, 'D', 'pino', 10, 12, 1), (11440, 11560, 'D', 'monte', 10, 3.5, 1), (11920, 12040, 'D', 'pino', 12, 13, 2), (12270, 12330, 'D', 'monte', 10, 5, 1), (12450, 12540, 'D', 'euc', 12, 13, 1),
    (12580, 12700, 'D', 'monte', 9, 4, 1), (12800, 12920, 'D', 'monte', 10, 6, 2), (13640, 13680, 'D', 'cipres', 10, 14, 1), (16890, 16960, 'D', 'acacia', 12, 11, 1), (17360, 17500, 'D', 'mixto', 14, 11, 2),
    (17690, 17760, 'D', 'monte', 12, 8, 1), (18030, 18120, 'D', 'euc', 14, 12, 1), (19900, 20000, 'D', 'mixto', 14, 10, 2), (20060, 20230, 'D', 'monte', 9, 8, 2), (20260, 20560, 'D', 'mixto', 16, 10, 2),
    (20600, 20720, 'D', 'mixto', 16, 9, 2), (21080, 21150, 'D', 'euc', 12, 16, 1), (22980, 23160, 'D', 'acacia', 7, 7, 2), (23400, 23440, 'D', 'euc', 8, 16, 1), (24990, 25200, 'D', 'acacia', 8, 9, 2),
    (25360, 25440, 'D', 'monte', 10, 7, 1), (25690, 25770, 'D', 'pino', 9, 9, 2), (27390, 27520, 'D', 'pino', 6.5, 11, 1), (28480, 28600, 'D', 'mixto', 9, 8, 2), (28740, 28830, 'D', 'acacia', 8, 9, 2),
    (29420, 29560, 'D', 'mixto', 18, 11, 2), (29760, 29830, 'D', 'euc', 8, 12, 1), (30120, 30300, 'D', 'monte', 12, 6, 2), (30430, 30560, 'D', 'euc', 11, 13, 1), (30700, 31050, 'D', 'acacia', 9, 11, 3),
    (31050, 31330, 'D', 'acacia', 8, 12, 3), (31400, 31760, 'D', 'euc', 8, 14, 3), (31760, 31960, 'D', 'euc', 6, 14, 3), (32140, 32330, 'D', 'euc', 9, 14, 1), (32830, 32900, 'D', 'euc', 9, 13, 1),
    (33180, 33420, 'D', 'monte', 6, 6, 2), (33880, 34020, 'D', 'euc', 9, 12, 1), (34240, 34450, 'D', 'monte', 5, 8, 3), (34500, 34760, 'D', 'monte', 5, 7, 3)]
SEPARADOR = [
    (880, 1120, 'I', 'ciruelo', 4, 3.4, 1), (1230, 1300, 'I', 'ciruelo', 4, 3.4, 1), (2250, 2330, 'I', 'ciruelo', 4, 3.6, 2), (4480, 4560, 'I', 'ciruelo', 4, 3.6, 1), (7150, 7250, 'I', 'ciruelo', 4, 3.4, 1),
    (8000, 8080, 'I', 'ciruelo', 4, 3.8, 2), (8490, 8600, 'I', 'ciruelo', 4, 3.2, 1), (10240, 10620, 'I', 'ciruelo', 4.5, 3.4, 1), (10700, 11000, 'I', 'ciruelo', 4, 3.4, 1), (11090, 11200, 'I', 'ciruelo', 4, 3.6, 2),
    (11420, 11560, 'I', 'ciruelo', 4, 3.4, 1), (11740, 11790, 'I', 'ciruelo', 4, 3.4, 1), (13100, 13200, 'I', 'ciruelo', 4.5, 3.4, 1), (13300, 13400, 'I', 'ciruelo', 4, 3.6, 2), (13480, 13560, 'I', 'ciruelo', 4, 3.4, 1),
    (2420, 2760, 'I', 'acacia', 5, 8, 1), (2940, 3000, 'I', 'acacia', 5, 7, 1), (3240, 3360, 'I', 'acacia', 5, 7, 1), (5640, 5700, 'I', 'mixto', 5, 9, 1), (5820, 5900, 'I', 'mixto', 6, 10, 1),
    (6150, 6250, 'I', 'pino', 5, 9, 1), (7350, 7420, 'I', 'mixto', 5, 10, 1), (7850, 8000, 'I', 'acacia', 5, 10, 2), (9230, 9260, 'I', 'pino', 4, 12, 1), (12270, 12400, 'I', 'acacia', 6, 7, 1),
    (12620, 12700, 'I', 'acacia', 5, 7, 1), (12900, 13000, 'I', 'mixto', 6, 11, 1), (13320, 13480, 'I', 'acacia', 7, 7, 1), (14300, 14560, 'I', 'bola', 4, 4, 1), (14650, 14780, 'I', 'bola', 4, 4.2, 1),
    (17530, 17800, 'I', 'mixto', 6, 9, 2), (17880, 17940, 'I', 'monte', 5, 5, 1), (18000, 18180, 'I', 'acacia', 4.5, 6, 2), (18400, 18560, 'I', 'acacia', 5, 5, 1), (20060, 20200, 'I', 'euc', 6, 18, 3),
    (20690, 20730, 'I', 'euc', 9, 17, 1), (21940, 22140, 'I', 'pino', 5, 9, 2), (22980, 23030, 'I', 'pino', 7, 10, 1), (28120, 28300, 'I', 'monte', 5, 6, 1), (28420, 28560, 'I', 'acacia', 5, 8, 2),
    (29440, 29560, 'I', 'acacia', 6, 8, 1), (30440, 30640, 'I', 'euc', 8, 15, 2), (31100, 31500, 'I', 'acacia', 8, 7, 1), (31570, 31700, 'I', 'euc', 10, 11, 1), (31800, 31900, 'I', 'euc', 8, 13, 1),
    (32240, 32330, 'I', 'acacia', 6, 8, 1), (32900, 33000, 'I', 'acacia', 6, 8, 2), (33210, 33280, 'I', 'euc', 8, 11, 1)]
SUR = [
    (560, 720, 'D', 'acacia', 10, 9, 1), (860, 960, 'D', 'acacia', 9, 9, 2), (1750, 1900, 'D', 'monte', 6, 7, 3), (2050, 2200, 'D', 'acacia', 7, 11, 3), (2360, 2480, 'D', 'euc', 9, 15, 2),
    (2680, 2780, 'D', 'acacia', 14, 10, 1), (2960, 3130, 'D', 'acacia', 7, 6, 1), (3260, 3400, 'D', 'euc', 14, 13, 1), (3560, 3680, 'D', 'euc', 9, 13, 1), (3800, 3960, 'D', 'euc', 9, 12, 2),
    (4170, 4260, 'D', 'mixto', 8, 9, 2), (4440, 4600, 'D', 'monte', 7, 6, 2), (5060, 5160, 'D', 'euc', 7, 14, 1), (5780, 5900, 'D', 'euc', 10, 13, 2), (6540, 6640, 'D', 'euc', 10, 12, 1),
    (9560, 9700, 'D', 'mixto', 16, 10, 2), (10780, 10830, 'D', 'euc', 11, 13, 1), (11360, 11430, 'D', 'euc', 12, 13, 1), (15280, 15340, 'D', 'acacia', 8, 8, 1), (17380, 17480, 'D', 'acacia', 10, 9, 2),
    (17660, 17800, 'D', 'mixto', 12, 10, 3), (18560, 18700, 'D', 'pino', 9, 6, 1), (19560, 19650, 'D', 'cipres', 12, 10, 1), (22180, 22240, 'D', 'cipres', 9, 10, 1), (22460, 22560, 'D', 'acacia', 12, 9, 2),
    (23360, 23520, 'D', 'pino', 9, 10, 1), (24560, 25000, 'D', 'monte', 8, 7, 2), (25150, 25300, 'D', 'pino', 10, 9, 2), (25480, 25640, 'D', 'euc', 10, 14, 1), (25760, 25900, 'D', 'acacia', 7, 11, 2),
    (26060, 26160, 'D', 'acacia', 8, 8, 2), (26380, 27050, 'D', 'mixto', 13, 11, 1), (27260, 27380, 'D', 'euc', 14, 13, 1), (29020, 29180, 'D', 'euc', 9, 13, 2), (29380, 29480, 'D', 'monte', 7, 6, 3),
    (29940, 30060, 'D', 'acacia', 9, 8, 1), (31840, 31900, 'D', 'euc', 9, 13, 1), (32660, 32760, 'D', 'acacia', 10, 8, 2), (33250, 33400, 'D', 'euc', 10, 13, 1)]
# de, a, costado, alto, metros desde la berma, textura, con teja. 'metal_osc' es la polisombra negra de los cultivos
TAPIAS = {'TCN': [(5170, 5260, 'D', 2.2, 9, 'ladrillo', False), (13120, 13190, 'D', 3.5, 8, 'concreto_muro', False), (27430, 27650, 'D', 3, 9, 'metal_osc', False), (28830, 29330, 'D', 3.2, 9, 'metal_osc', False)],
          'TCS': [(22560, 22680, 'D', 2, 9, 'concreto_muro', False)]}
SETOS = {'TCN': [(1760, 1900, 'I', .9, 3, 1), (3880, 4200, 'I', .9, 3, 1), (4440, 4470, 'I', 1, 3, 1), (4580, 4760, 'I', 1, 3, 1), (5100, 5260, 'I', 1, 3, 1), (5290, 5420, 'I', 1, 3.2, 1), (6440, 6760, 'I', 1, 3, 1),
                 (2580, 2690, 'D', 2.6, 8, 1.4), (21940, 22010, 'D', 1.3, 8, 1.2), (32100, 32560, 'D', 2.2, 7, 1.5), (33480, 33610, 'D', 1.8, 6, 1.3)],
         'TCS': [(22400, 22540, 'D', 1.5, 9, 1.2), (24000, 24300, 'D', 3.4, 9, 1.6)]}
# de, a, costado, alto, cuanto se recuesta por metro de alto, textura
TALUDES = {'TCN': [(1690, 1890, 'D', 6, .5, 'grava'), (8480, 8620, 'D', 5, .6, 'grava'), (9000, 9120, 'D', 3, .5, 'grava'), (18370, 18530, 'D', 4, .5, 'grava'), (33620, 33830, 'D', 9, .6, 'grava'), (33890, 34010, 'D', 3, .6, 'grava')],
           'TCS': [(3550, 3690, 'D', 4, .6, 'grava'), (4440, 4590, 'D', 4, .6, 'grava'), (4740, 4890, 'D', 5, .5, 'grava'), (17950, 18070, 'D', 8, .4, 'grava')]}

# de, a: paredes blancas de cultivos bajo plastico, que en las fotos son polisombra negra
CULTIVOS = [(27400, 27700), (28800, 29400), (32300, 32800)]


def polisombra(V, m, cuenta):
    if V.nombre != 'TCN' or m['t'] != 'medio' or m['k'] != 'b' or not len(m['f']):
        return
    lejos, i = cKDTree(np.c_[V.x, V.z]).query(m['p'][:, [0, 2]])
    s, lado = V.s[i], (m['p'][:, 0] - V.x[i]) * np.cos(V.h[i]) + (m['p'][:, 2] - V.z[i]) * np.sin(V.h[i])
    Q = m['p'][m['f']]
    grande = np.zeros(len(m['p']), bool)   # los muros pintados con 'pal_ext', que tambien es la textura de los postes
    grande[m['f'][np.hypot(*np.ptp(Q[..., [0, 2]], 1).T) > 8]] = True
    k = ((m['l'] == V.R['b'].index('panete')) | (m['l'] == V.R['b'].index('pal_ext')) & grande) & (lejos < 60) & (lado > 5) & np.any([(s > a) & (s < b) for a, b in CULTIVOS], axis=0)
    m['l'] = np.where(k, V.R['b'].index('metal_osc'), m['l'])
    cuenta['vertices de polisombra'] += int(k.sum())


if __name__ == '__main__':
    for via, bosques in (('TCN', NORTE + SEPARADOR), ('TCS', SUR)):
        # al pie de los bosques densos, una hilera de monte: en las fotos no se ven los troncos desde abajo
        bosques = bosques + [(a, b, l, 'monte', d - 1.2, 3, 1) for a, b, l, c, d, h, n in bosques if n > 1 and c != 'monte' and l == 'D']
        X = types.SimpleNamespace(BOSQUES=bosques, TAPIAS=TAPIAS[via], SETOS=SETOS[via], TALUDES=TALUDES[via], BARANDAS=[], ANDEN=[], CUNETA=[])
        sin_cerca = [(a, b, l, d + 1) for a, b, l, _, d, *_ in X.TAPIAS + X.SETOS if l == 'D'] + [(a, b, l, 9) for a, b, l, c, *_ in bosques if c == 'monte' and l == 'D']
        orillas.principal(sys.argv[1], (200, 35450), dict(vars(X), ademas=lambda Z, V, g, cuenta: autopista.ademas(Z, V, g, cuenta, X), sin_cerca=sin_cerca, malla=polisombra), via)
