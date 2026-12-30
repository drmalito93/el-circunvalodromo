"""Edificios de la avenida rehechos segun sus fotos: fachada propia por cada lado, balcones, machones, miradores y remates.

Uso, desde codigo/, una sola vez y despues de fachadas.dibujos(), sierras.py y miramonte.py:
  python3 tools/circunvalar/medidos.py vias.json 7     (y despues, tambien una sola vez cada una, 8 y 9)
La planta y el alto son los del catastro, que ya estaban. De las fotos salen el tipo de cada lado (ver MEDIDOS en
fachadas_tex.py), el material y lo que sobresale; cuanto sobresale es a ojo.
"""
import collections
import json
import pathlib
import sys

import numpy as np
from scipy.spatial import cKDTree

import fachadas as fa
import fachadas_tex as tex
from bordes import PISTA, Piezas, guarda, lee
from fachadas_fotos import edificios
from mundo import archivos, carga, hojas, normales, une
from sierras import bloque
from volumen import caja as media_caja, tramos

ARRIBA = np.array([0, 1., 0])
# x, z del edificio; tipo y material de sus lados; excepciones por rumbo (hacia donde mira el lado, x y z).
RONDA7 = [
    (-492.4, 1797.3, 'xA', []),                                          # torre de ladrillo claro con columnas de vidrio
    (-2090.0, 5057.5, 'kW', []),                                         # torre blanca de vidrio
    (-1173.9, 2978.1, 'gL', [(-.73, -.69, 'GL')]),                       # dos machones blancos de abajo arriba y marquesina
    (-2043.7, 4799.5, 'fW', []),                                         # casa grande de franjas blancas
    (-268.5, 1616.8, 'qC', []),                                          # ladrillo pardo con terrazas entre machones
    (-1218.0, 2912.3, 'gL', []),
    (-1658.6, 3778.1, 'gL', [(.86, -.51, 'xL'), (-.86, .51, 'mL')]),
    (466.1, -1842.4, 'gA', [(-.85, -.53, 'dB')]),                        # terrazas de baranda
    (-1481.7, 2553.5, 'gL', [(.78, .63, 'dL'), (.21, .98, 'dL')]),       # terrazas de ladrillo
    (-1458.8, 3361.7, 'mO', [(-.90, -.44, 'dO'), (-.42, .91, 'dO')]),    # terrazas blancas sobre ladrillo oscuro
    (-1300.9, 2571.6, 'dB', []),
    (-1549.6, 3456.7, 'dA', [(-.98, -.19, 'mA')]),                       # machones inclinados
    (-1515.7, 3608.8, 'gL', []),
    (-1796.8, 4286.3, 'gL', [(.47, -.88, 'mL'), (-.49, .87, 'mL')]),
    (-1679.3, 4170.8, 'mO', []),
    (-1534.0, 3393.2, 'gL', []),
    (-1525.2, 3398.0, 'gL', []),
    (-1522.4, 3590.3, 'gL', []),
    (-1207.2, 2908.9, 'gL', []),                                         # frente curvo
    (-1468.9, 3356.9, 'dO', []),
    (-1470.1, 3369.7, 'dO', []),
    (-2093.8, 5044.6, 'kW', [])]
# `+` al final: terrazas escalonadas, cada piso un poco mas afuera que el de arriba.
RONDA8 = [
    (-1917.5, 4454.2, 'hO', []),
    (-1640.6, 3973.4, 'fG', []),
    (-1923.4, 4668.0, 'gL', []), (-1920.5, 4681.8, 'gL', []),
    (-1844.5, 4347.1, 'hA', [(.48, -.88, 'mA')]),
    (-1539.5, 3516.6, 'dW+', []), (-1552.9, 3514.9, 'fG', []),
    (-1367.0, 3062.0, 'gL', []), (-1374.2, 3090.8, 'dW', []),
    (-2028.6, 4915.4, 'dL', []), (-2036.8, 4908.9, 'dL', []),
    (-2052.6, 4982.3, 'dA', []), (-2049.8, 4964.7, 'fL', []), (-2047.8, 4943.2, 'fW', []),
    (-1406.9, 3247.0, 'fL', []),
    (-1973.8, 4765.1, 'fL', []), (-1962.4, 4747.1, 'gL', []),
    (-2075.6, 5151.2, 'hO', []),
    (-1490.2, 3302.9, 'gL', []), (-1493.0, 3313.2, 'fW', []),
    (-1573.7, 3576.9, 'dL', []),
    (-1525.7, 3672.8, 'fL', []),
    (-319.8, 1722.1, 'gL', []), (-319.0, 1741.3, 'fL', []), (-311.4, 1732.1, 'fL', [])]
# `*` al final: tiene un muro ciego que en la foto si tiene ventanas. `=`: conserva sus muros ciegos como estan.
RONDA9 = [
    (-1823.6, 4314.7, 'sC', []), (-1895.5, 4402.6, 'sC', []),
    (-1376.7, 3184.2, 'gL', []),
    (-1828.4, 4259.0, 'fL', []), (-1612.1, 3972.6, 'fL', []),
    (-1321.7, 2586.4, 'gA', []), (-1104.7, 2308.9, 'gA', []),
    (-1511.9, 3355.4, 'gL', []), (-1530.5, 3350.1, 'gL', []),
    (-1260.0, 2536.4, 'sL*', []),
    (-1653.4, 3827.4, 'mL', []),
    (-1902.4, 4641.2, 'fL', []), (-1902.7, 4655.8, 'mA', []), (-1906.7, 4645.6, 'mA', []),
    (-1271.7, 2834.2, 'gL', []), (-1266.8, 2850.0, 'gL', []),
    (-573.6, 1759.4, 'tA', []),
    (-2051.2, 4820.6, 'fW', []),
    (-1504.2, 3555.6, 'gL', []),
    (-1262.6, 2940.9, 'gL', []),
    (-240.9, 1538.5, 'fL', []), (-240.8, 1542.1, 'fL', []),
    (-1872.0, 4373.0, 'gL', [(.58, -.81, 'hO')]), (-1876.3, 4380.1, 'gL', []),
    (-1599.1, 3936.1, 'gL', []), (-1601.6, 3928.0, 'gL', []),
    (-1405.9, 2586.3, 'mL=', []), (-1377.9, 2603.3, 'gL*', []), (-1349.2, 2594.2, 'gL', []),
    (-1487.2, 2605.4, 'kW', []), (-1497.1, 2577.9, 'gL', []),
    (-400.4, 1799.5, 'gL', []), (-385.0, 1791.7, 'gL', []),
    (-1350.0, 2539.8, 'dL*', []),
    (-1684.4, 4098.5, 'sA', []), (-1672.7, 4071.0, 'sA', []), (-1663.4, 4042.9, 'sA', []), (-1698.6, 4124.0, 'sA', []),
    (-1675.3, 4008.2, 'dB', []),
    (-271.4, 1437.6, 'gL', []),
    (-1526.2, 3604.7, 'dL', []), (-1531.3, 3618.7, 'xL', [])]
RONDA10 = [
    (-1278.9, 2545.1, 'hA', []), (-2065.6, 5001.6, 'dL', []),
    (-1595.1, 3953.0, 'gL', []),
    (-1294.0, 3068.1, 'dL', []), (-2040.9, 4928.6, 'fL', []),
    (-1452.3, 3343.4, 'gL', []), (-1597.1, 4045.8, 'gL', []),
    (-1852.9, 4281.0, 'fL', []), (-1859.0, 4285.9, 'fL', []),
    (45.2, 383.8, 'gL', []), (54.4, 360.8, 'gL', []), (-421.9, 1800.0, 'gL', []),
    (-1244.6, 2531.9, 'dA', []), (-1219.5, 2511.4, 'gL', []),
    (-1905.1, 4486.9, 'gL', []),
    (-297.7, 1709.4, 'gL*', []), (-283.0, 1464.7, 'dB', []),
    (-1367.5, 2551.2, 'gL', []), (-1391.0, 2541.3, 'gL', []),
    (-1431.5, 2636.9, 'gL', []), (-1439.2, 2624.7, 'fL', [])]
RONDA11 = [
    (-1592.3, 3973.2, 'fL', []), (-1859.3, 4278.0, 'fL', []),
    (-1618.5, 4101.7, 'fL', []), (-1628.9, 4114.7, 'gL', []),
    (383.7, -1551.3, 'gL', []), (-1287.7, 2830.6, 'gL', []), (260.1, -1367.9, 'mA', []),
    (-1331.9, 2698.1, 'fW', []), (-1351.5, 2685.3, 'gL', []), 
    (-2034.9, 4897.7, 'gL*', []), (-2070.4, 4903.9, 'dL', []),
    (-1903.1, 4630.7, 'fL', []), (-1894.8, 4612.1, 'fL', []), (-1881.3, 4616.7, 'gL', []), 
    (-1493.3, 3328.3, 'fL', []),
    (-1372.0, 2673.6, 'mL', []), (-1389.5, 2673.8, 'fL', []), (-1354.7, 2680.0, 'dW', []),
    (-1423.1, 3169.0, 'mA', []),
    (75.8, 353.1, 'gA', []), (69.1, 363.4, 'gL', []),
    (-1530.5, 3352.2, 'gL', [])]
RONDA12 = [
    (-1360.5, 3151.1, 'gA', []), (-1402.1, 2668.8, 'gL', []), (-1398.1, 2663.4, 'gL', []),
    (-1423.9, 3164.2, 'mA', []), (-1948.8, 4743.7, 'gL', []), (-1937.7, 4725.6, 'gL*', []),
    (-1278.2, 2840.1, 'dL', []),
    (-351.3, 1762.8, 'gL*', []), (-320.4, 1752.2, 'gL', []), (-313.4, 1822.4, 'dL', []),
    (-2099.3, 5195.7, 'gL', []),
    (-485.0, 1711.1, 'dL', []), (-521.8, 1719.8, 'gL', []),
    (-1982.8, 4781.1, 'fW', []), (-1596.8, 4089.6, 'fW', [])]
CLARO_L = {'f_med_mO': 'f_med_mL', 'lad_osc': 'ladrillo', 'f_pb_osc': 'f_pb_torre'}
ROJO = {'f_casa_rosa0': 'f_casa_rojo0', 'f_casa_rosa1': 'f_casa_rojo1'}
BLANCA = {'f_casa_rosa0': 'f_casa_blanca0', 'f_casa_rosa1': 'f_casa_blanca1'}
OCRE_BLANCA = {'f_casa_ocre0': 'f_casa_blanca0', 'f_casa_ocre1': 'f_casa_blanca1'}
# Mismo dibujo en otro color: solo cambia la capa.
REPINTA = {'11': [(-1673.8, 4165.8, CLARO_L), (-127.2, 565.0, ROJO), (-144.5, 557.7, ROJO), (-139.6, 646.2, ROJO), (111.1, -1128.4, ROJO),
                  (-147.1, 623.6, BLANCA)],
           '12': [(-229.4, 1073.8, OCRE_BLANCA)]}
TABLAS = {'7': RONDA7, '8': RONDA8, '9': RONDA9, '10': RONDA10, '11': RONDA11, '12': RONDA12}
ALETAS = {(-1549.6, 3456.7): (1., .02, 11.)}   # machones que suben por encima del techo, cada tantos metros
MURO = dict(G='concreto', L='ladrillo', O='lad_osc', A='lad_ocr', B='panete', W='i_sierrab', C='lad_par')
PB = dict(G='f_pb_con', L='f_pb_torre', O='f_pb_osc', A='f_pb_ocr', B='f_pb_bla', W='f_pb_bla', C='f_pb_ocr')
VIEJAS = ['concreto', 'ladrillo', 'lad_osc', 'lad_ocr', 'panete']
CLARO = 'i_sierrab'


def baranda(Z, a, b, y):
    """Tres tubos y sus parales entre dos puntos del plano."""
    a, b = np.array(a), np.array(b)
    for h in (.4, .7, 1.02):
        bloque(Z, a, b, 0, 1, .05, y + h - .025, y + h + .025, 'metal_osc')
    n = max(1, round(np.linalg.norm(b - a) / 2.4))
    e = .025 / np.linalg.norm(b - a)
    for t in np.linspace(e, 1 - e, n + 1):
        bloque(Z, a, b, t - e, t + e, .05, y, y + 1., 'metal_osc')


def caja(Z, c, r, q, ancho, fondo, y0, y1, piel, abajo=True):
    """La de volumen.py con espalda: en una esquina, lo que pasa de la pared se ve por detras."""
    media_caja(Z, c, r, q, ancho, fondo, y0, y1, piel, abajo)
    p = lambda x, y: (c + r * x) * (1, 0, 1) + ARRIBA * y
    h, w = y1 - y0, ancho
    Z.cara([p(-w / 2, y0), p(w / 2, y0), p(w / 2, y1), p(-w / 2, y1)], [[0, h / 4], [w / 4, h / 4], [w / 4, 0], [0, 0]], -q, piel, 'medio')


def machon(Z, c, r, q, ancho, fondo, y0, y1, techo, piel):
    """Machon pegado a la pared que sigue por encima del techo: ahi tambien se le ve la espalda."""
    caja(Z, c, r, q, ancho, fondo, y0, y1, piel)
    h = y1 - techo + .5
    p = lambda x, y: (c + r * x) * (1, 0, 1) + ARRIBA * y
    Z.cara([p(-ancho / 2, y1 - h), p(ancho / 2, y1 - h), p(ancho / 2, y1), p(-ancho / 2, y1)],
           [[0, h / 4], [ancho / 4, h / 4], [ancho / 4, 0], [0, 0]], -q, piel, 'medio')


def volumen(Z, tipo, m, a, b, q, r, fondo, pisos, y0, y1, uv, luz, escalon=False):
    """Lo que sobresale de un lado: a y b son sus puntas a lo largo de r; uv(x, y) es el dibujo."""
    en = lambda x, d=0: r * x + q * (fondo + d)
    xz = lambda x, d=0: en(x, d)[[0, 2]]
    w, n = b - a, max(1, round((b - a) / 12 * tex.MEDIDOS[tipo]))
    p, piel = w / n, MURO[m]
    if w < 3:
        return
    if tipo == 'd':
        for i, y in enumerate(pisos):
            s = min(.4 * (len(pisos) - 1 - i), 2.4) if escalon else 0.   # lo que sale de mas
            bloque(Z, xz(a, .55 + s / 2), xz(b, .55 + s / 2), 0, 1, 1.1 + s, y - .2, y + .1, piel if m in 'LA' else 'concreto' if m == 'W' else CLARO)
            if m in 'LAOW':
                k = piel if m in 'LA' else CLARO
                bloque(Z, xz(a, 1.03 + s), xz(b, 1.03 + s), 0, 1, .14, y + .1, y + 1.02, k)
                for x in (a + .07, b - .07):
                    bloque(Z, xz(x, 0), xz(x, .96 + s), 0, 1, .14, y + .1, y + 1.02, k)
            else:
                baranda(Z, xz(a, 1.04 + s), xz(b, 1.04 + s), y + .1)
        for i in range(1, n) if p * 1 > 4 else ():
            caja(Z, en(a + i * p), r, q, .22, .98, pisos[0], y1 - .1, piel)   # muro entre apartamentos
    elif tipo == 'g':
        for i in range(n):   # mirador: el dibujo de la pared, medio metro mas afuera
            xa, xb, d = a + i * p + p * .03, a + i * p + p * .7, .55
            lo, hi = pisos[0], y1 - .05
            Q = [en(x, d) + ARRIBA * y for x, y in ((xa, lo), (xb, lo), (xb, hi), (xa, hi))]
            Z.cara(Q, [uv(x, y) for x, y in ((xa, lo), (xb, lo), (xb, hi), (xa, hi))], q, f'f_med_g{m}', 'medio')
            luz.append(([c + q * .03 for c in Q], [uv(x, y) for x, y in ((xa, lo), (xb, lo), (xb, hi), (xa, hi))], q, 'g'))
            t = lambda *c: [en(x, e) + ARRIBA * y for x, e, y in c]
            h = hi - lo
            for x, s in ((xa, -r), (xb, r)):
                Z.cara(t((x, 0, lo), (x, d, lo), (x, d, hi), (x, 0, hi)), [[0, h / 4], [d / 4, h / 4], [d / 4, 0], [0, 0]], s, piel, 'medio')
            for y, s in ((lo, -ARRIBA), (hi, ARRIBA)):
                Z.cara(t((xa, 0, y), (xb, 0, y), (xb, d, y), (xa, d, y)), [[0, 0], [(xb - xa) / 4, 0], [(xb - xa) / 4, d / 4], [0, d / 4]], s, piel, 'medio')
    elif tipo == 'x':
        for i in range(n):
            for x in (.055, .445):
                machon(Z, en(a + (i + x) * p), r, q, .3, .45, y0, y1 + .7, y1, piel)
    elif tipo == 'q':
        for i in range(n):
            machon(Z, en(a + i * p + p * .11), r, q, p * .22, .45, y0, y1 + .5, y1, piel)
    elif tipo == 'k':
        for y in [*pisos, y1]:
            caja(Z, en((a + b) / 2), r, q, w + .3, .4, y - .12, y + .12, CLARO)
        for i in range(n + 1):
            caja(Z, en(a + i * p), r, q, .08, .25, y0, y1, CLARO, False)
    elif tipo == 'f':
        for y in pisos:
            caja(Z, en((a + b) / 2), r, q, w + .3, .35, y - .28, y + 1., CLARO if m == 'W' else piel)
    elif tipo == 's':   # el marco sale medio metro alrededor del vidrio
        for i in range(n):
            for u in (.05, .95):
                caja(Z, en(a + (i + u) * p), r, q, p * .1, .5, y0, y1, piel)
        caja(Z, en((a + b) / 2), r, q, w, .5, y1 - .8, y1 + .06, piel)
    elif tipo == 'h':
        for i in range(n):
            u, v = a + (i + .05) * p, a + (i + .52) * p
            for y in pisos:
                bloque(Z, xz(u, .5), xz(v, .5), 0, 1, 1., y - .2, y + .12, CLARO)
                baranda(Z, xz(u, .95), xz(v, .95), y + .12)
    if tipo not in 'fks':
        caja(Z, en((a + b) / 2), r, q, w + .2, .12, y1 - .3, y1 + .06, piel if tipo in 'gx' else 'concreto')


def remates(Z, caras):
    """Lo que solo tiene un edificio."""
    for (ex, ez), L in caras.items():
        for (q, r, fondo, a, b, y0, y1, tipo) in L:
            en = lambda x, d=0: r * x + q * (fondo + d)
            if (ex, ez) == (-492.4, 1797.3) and b - a > 6 and q[2] < -.8:   # aletas escalonadas de la corona
                for x, s in ((a + .5, 1), (b - .5, -1)):
                    for i, h in enumerate((8.5, 6., 3.2)):
                        machon(Z, en(x + s * i * .95, -2.1), r, q, .95, 2.6, y1 - 1, y1 + h, y1, 'lad_ocr')
            if tipo == 'GL':   # dos machones blancos y la marquesina de la entrada
                w = b - a
                for x in (.3, .7):
                    machon(Z, en(a + w * x), r, q, .8, .95, y0, y1 + 1.6, y1, CLARO)
                caja(Z, en((a + b) / 2), r, q, w * .95, 3., y0 + 3.3, y0 + 3.9, CLARO)
                for x in (.1, .37, .63, .9):
                    c = en(a + w * x, 2.7)[[0, 2]]
                    bloque(Z, c - r[[0, 2]] * .22, c + r[[0, 2]] * .22, 0, 1, .44, y0 - 1.5, y0 + 3.3, CLARO)
            if (ex, ez) in ALETAS:
                nx, nz, cada = ALETAS[ex, ez]
                if q[0] * nx + q[2] * nz > .95 and b - a > cada:
                    n = round((b - a) / cada)
                    for i in range(n + 1):
                        machon(Z, en(a + .5 + i * (b - a - 1) / n), r, q, .9, 1.6, y0, y1 + 1.8, y1, 'lad_ocr')


def curvas(T, T3, n, area, nom, nueva, luces, clase, sesgo):
    """Los frentes curvos vienen partidos en paredes angostas y ciegas: el dibujo corre de una a otra."""
    lados = collections.defaultdict(list)
    for t in T:
        if abs(n[t, 1]) < .1 and area[t] > .02:
            q = n[t] * (1, 0, 1) / np.hypot(n[t, 0], n[t, 2])
            lados[(*np.round(q, 1), round(float(T3[t, 0] @ q) * 2))].append(t)
    piezas = []
    for S in lados.values():
        q = n[S[0]] * (1, 0, 1) / np.hypot(n[S[0], 0], n[S[0], 2])
        r = np.array([-q[2], 0, q[0]])
        X = T3[S] @ r
        a, b, fondo = X.min(), X.max(), float(T3[S[0], 0] @ q)
        if .3 < b - a < 3.6 and np.ptp(T3[S][:, :, 1]) > 6:
            piezas.append((S, q, r, a, b, (r * a + q * fondo)[[0, 2]], (r * b + q * fondo)[[0, 2]]))
    sigue = {}
    for i, u in enumerate(piezas):
        for j, w in enumerate(piezas):
            if i != j and np.linalg.norm(u[6] - w[5]) < .2 and u[1] @ w[1] > .75:
                sigue[i] = j
    for i in set(range(len(piezas))) - set(sigue.values()):
        fila = [i]
        while fila[-1] in sigue and sigue[fila[-1]] not in fila:
            fila.append(sigue[fila[-1]])
        largo = sum(piezas[k][4] - piezas[k][3] for k in fila)
        if len(fila) < 2 or largo < 4.5:
            continue
        nb = tex.MEDIDOS[clase[0]]
        veces, va = max(1, round(largo / 12 * nb)) / nb, 0.
        for k in fila:
            S, q, r, a, b, *_ = piezas[k]
            uv = lambda x, y, a=a, va=va, k=veces / largo: [(va + x - a) * k, y * sesgo[0] + sesgo[1]]
            for t in S:
                nueva[t] = ('f_med_' + clase, uv)
            Y, fondo = T3[S][:, :, 1], float(T3[S[0], 0] @ q) + .03
            Q = [(a, Y.min()), (b, Y.min()), (b, Y.max()), (a, Y.max())]
            luces.append(([r * x + q * fondo + ARRIBA * y for x, y in Q], [uv(x, y) for x, y in Q], q, clase[0]))
            va += b - a


# En la ronda 9 la hoja b se lleno: f_ocr_p, f_con_c y f_ros_c, casi sin uso, dejaron su lugar a estos tres dibujos.
HEREDA = dict(f_med_sA='f_ocr_b', f_med_sL='f_con_b', f_med_sC='f_osc_c')


def principal(vias, tabla, previas=(), repinta=()):
    from capas_b import pon
    if 'metal_osc' not in hojas()['b']: # la hoja se comprime con perdida: no repetirlo
        pon('b', dict(metal_osc=np.ones((64, 64, 3)) * (62, 63, 65)))
    P, F, I, N, nom, num = edificios()
    R = hojas()
    M = {(f, j): m for f in archivos() for j, m in enumerate(lee(f))}
    UV = np.vstack([M[f, j]['uv'] for f, j, *_ in N])
    n, area = normales(P, F)
    T3 = P[F]
    cen = T3.mean(1)
    ejes = np.vstack([np.array(vias[k])[:, 1:4] for k in 'SN'])
    K = cKDTree(ejes[:, [0, 2]])
    es = num >= 0
    lo, hi = np.full((num.max() + 1, 3), 1e9), np.full((num.max() + 1, 3), -1e9)
    np.minimum.at(lo, num[es], T3[es].min(1))
    np.maximum.at(hi, num[es], T3[es].max(1))
    sitio = cKDTree(((lo + hi) / 2)[:, [0, 2]])
    medio = np.array([m[2] == 'medio' for m in N])[I[:, 0]]
    suelta = medio & ~es & np.isin(nom, VIEJAS)
    Z, fuera, nueva, luces, planos, caras = Piezas(R), np.zeros(len(F), bool), {}, [], [], {}
    for ex, ez, base, otros in tabla:
        d, e = sitio.query([ex, ez])
        assert d < 1.5, (ex, ez, d)
        T = np.flatnonzero(num == e)
        techo = T3[T[n[T, 1] > .8]][:, :, [0, 2]]

        def cubre(p):
            s = [np.sign((techo[:, (i + 1) % 3, 0] - techo[:, i, 0]) * (p[1] - techo[:, i, 1]) - (techo[:, (i + 1) % 3, 1] - techo[:, i, 1]) * (p[0] - techo[:, i, 0])) for i in range(3)]
            return (np.abs(sum(s)) == 3).any()
        de = lambda q, w=99: max([(q[0] * x + q[2] * z, c) for x, z, c in otros if q[0] * x + q[2] * z > .93 and (c != 'GL' or w > 12)] or [(0, base)])[1]
        guia = max((t for t in T if nom[t].startswith('f_') and not nom[t].startswith('f_pb') and abs(n[t, 1]) < .1), key=lambda t: area[t])
        lados = collections.defaultdict(list)
        for t in T:
            if abs(n[t, 1]) > .1 or area[t] < .02:
                continue
            q = n[t] * (1, 0, 1)
            q /= np.linalg.norm(q)
            if nom[t].startswith('f_'):
                lados[(*np.round(q, 1), round(float(T3[t, 0] @ q) * 2))].append(t)
            elif nom[t] in VIEJAS:
                if base.endswith('='):
                    continue
                if base.endswith('*') and np.ptp(T3[t][:, 1]) > 6 and area[t] > 12:   # muro ciego que lleva ventanas
                    lados[(*np.round(q, 1), round(float(T3[t, 0] @ q) * 2))].append(t)
                    continue
                m = de(q)[1]
                nueva[t] = (MURO[m], None)
        suelo = max((T3[t][:, 1].min() for t in T if nom[t].startswith('f_pb')), default=T3[T][:, :, 1].min())
        L, sesgo = caras.setdefault((ex, ez), []), None
        for S in lados.values():
            S = np.array(S)
            t0 = S[area[S].argmax()]
            q = n[t0] * (1, 0, 1)
            q /= np.linalg.norm(q)
            r, fondo = np.array([-q[2], 0, q[0]]), float(T3[t0, 0] @ q)
            X, Y = T3[S] @ r, T3[S][:, :, 1]
            alta = np.array([not nom[t].startswith('f_pb') for t in S])
            for a, b in tramos([(x.min(), x.max()) for x in X]):
                clase = de(q, b - a)
                tipo, m = clase[0].lower(), clase[1]
                en = (X.min(1) > a - .1) & (X.max(1) < b + .1)
                if b - a < 1.6 or not (en & alta).any():
                    for t in S[en]:   # un primer piso en otro plano conserva sus puertas
                        nueva[t] = (PB[m] if b - a > 1.6 and nom[t].startswith('f_pb') else MURO[m], None)
                    continue
                k = S[en & alta][area[S[en & alta]].argmax()]
                k = k if nom[k].startswith('f_') else guia
                A = np.linalg.lstsq(np.c_[T3[k] @ r, T3[k][:, 1], np.ones(3)], UV[F[k]], rcond=None)[0][:, 1]
                assert abs(A[1] + 1 / 9) < .02, (ex, ez, A)
                nb = tex.MEDIDOS[tipo]
                veces = max(1, round((b - a) / 12 * nb)) / nb
                uv = lambda x, y, a=a, b=b, A=A, v=veces: [(x - a) / (b - a) * v, y * A[1] + A[2]]
                if clase == 'GL':   # ventana corrida entre los dos machones
                    uv = lambda x, y, a=a, b=b, A=A: [1 + .5 * ((x - a) / (b - a) - .3) / .4, y * A[1] + A[2]]
                for t in S[en]:
                    if nom[t].startswith('f_pb'):
                        nueva[t] = (f'f_med_{clase[0].lower()}{m}', uv) if clase in ('fW', 'kW', 'qC') else (PB[m], None)
                    else:
                        nueva[t] = (f'f_med_{tipo}{m}' if clase != 'GL' else 'f_cinta', uv)
                    planos.append((t, r, uv, tipo))
                ys = Y[en & alta]
                sesgo = sesgo or (A[1], A[2])
                y0, y1, ybase = ys.min(), ys.max(), T3[T][:, :, 1].min()
                # Las piezas viejas de este lado se van.
                O = T3[suelta]
                h, x, y = O @ q - fondo, O @ r, O[:, :, 1]
                quita = (h.min(1) > -.03) & (h.max(1) < 1.2) & (h.max(1) > .02) & (x.min(1) > a - .4) & (x.max(1) < b + .4) & (y.min(1) > ybase + 2.) & (y.max(1) < y1 + .2)
                fuera[np.flatnonzero(suelta)[quita]] = True
                c = r * (a + b) / 2 + q * fondo
                afuera = not cubre((c + q * .5)[[0, 2]])
                mismo = T[(n[T] @ q > .97) & (np.abs(T3[T] @ q - fondo).max(1) < .3) & (area[T] > .02)]   # el primer piso puede ir unos centimetros atras
                XM, YM = T3[mismo] @ r, T3[mismo][:, :, 1]
                for t in S[en] if afuera else ():   # en la ladera, lo que queda en el aire baja hasta el suelo
                    h = T3[t][:, 1].min() + .05
                    u = np.sort((T3[t] @ r)[T3[t][:, 1] < h])
                    bajo = (XM.min(1) < u.mean()) & (XM.max(1) > u.mean()) & (YM.min(1) < h - 1)
                    if len(u) == 2 and h > ybase + 1 and not bajo.any():
                        p = lambda x, y: (r * x + q * fondo) * (1, 0, 1) + ARRIBA * y
                        w = u[1] - u[0]
                        Z.cara([p(u[0], ybase), p(u[1], ybase), p(u[1], h), p(u[0], h)],
                               [[0, (h - ybase) / 4], [w / 4, (h - ybase) / 4], [w / 4, 0], [0, 0]], q, MURO[m], 'medio')
                if not afuera or y1 - y0 < 2.5:
                    continue
                d, j = K.query(c[[0, 2]])
                if d > 85 or (ejes[j] - c) @ q < -.35 * d:
                    continue
                pisos = [y for y in (np.arange(np.ceil((y0 * A[1] + A[2]) * 3 - 1e-3) - 200, 400) / 3 - A[2]) / A[1] if y0 - .1 < y < y1 - 2.2]
                pisos = sorted(y for y in pisos if tipo != 'h' or y > suelo + 2)   # sin balcon a ras del suelo
                if not pisos:
                    continue
                if any(np.allclose(q, w[0], atol=.05) and abs(fondo - w[2]) < .3 and w[3] < b - .5 and w[4] > a + .5 and w[5] < y1 - 1 and w[6] > y0 + 1 for w in L):
                    continue   # el mismo lado, dibujado dos veces
                L.append((q, r, fondo, a, b, y0, y1, clase))
                if clase != 'GL':
                    volumen(Z, tipo, m, a, b, q, r, fondo, pisos, y0, y1, uv, luces, clase.endswith('+'))
        if base[0] == 'g' and sesgo:
            curvas(T, T3, n, area, nom, nueva, luces, base, sesgo)
    # Muros sueltos (pretiles, esquinas) levantados sobre la planta de un edificio de la tabla: toman su material.
    solos = np.flatnonzero(~es & np.isin(nom, VIEJAS) & (np.abs(n[:, 1]) < .1) & (area > .02))
    for ex, ez, base, otros in [*tabla, *previas]:
        d, e = sitio.query([ex, ez])
        if d > 1.5 or base.endswith('='):
            continue
        T = np.flatnonzero(num == e)
        cerca = solos[np.hypot(*(cen[solos][:, [0, 2]] - [ex, ez]).T) < 90]
        dd = cKDTree(T3[T].reshape(-1, 3)[:, [0, 2]]).query(T3[cerca][:, :, [0, 2]])[0].max(1)
        for t in cerca[(dd < .12) & (T3[cerca][:, :, 1].min(1) > T3[T][:, :, 1].min() - 1)]:
            if t not in nueva and nom[t] != MURO[base[1]]:
                nueva[t] = (MURO[base[1]], None)
    if tabla is RONDA9:
        nueva |= {t: (HEREDA[nom[t]], None) for t in np.flatnonzero(np.isin(nom, list(HEREDA))) if t not in nueva and area[t] > 1e-4}
    for ex, ez, colores in repinta:
        d, e = sitio.query([ex, ez])
        assert d < 1.5, (ex, ez, d)
        cerca = ~es & (cen[:, [0, 2]] > lo[e][[0, 2]] - 1.3).all(1) & (cen[:, [0, 2]] < hi[e][[0, 2]] + 1.3).all(1)
        nueva |= {t: (colores[nom[t]], None) for t in np.flatnonzero(((num == e) | cerca) & np.isin(nom, list(colores))) if t not in nueva and area[t] > 1e-4}
    remates(Z, caras)
    # Triangulos: los que cambian se aplastan en su puesto y se agregan con su dibujo nuevo.
    donde = {x: k for k in 'ba' for x in R[k]}
    cambia = collections.defaultdict(list)
    for t in {*np.flatnonzero(fuera), *nueva}:
        cambia[I[t, 0]].append(t)
    piezas = Z.mallas()
    for f in archivos():
        L, nuevas = [M[f, j] for j in range(sum(1 for x in M if x[0] == f))], piezas.pop(f.stem, [])
        for i, (g, j, *_) in enumerate(N):
            if g != f or i not in cambia:
                continue
            m, por = L[j], collections.defaultdict(list)
            for t in cambia[i]:
                if t in nueva:
                    por[nueva[t][0]].append(t)
            viejo = m['f'].copy()
            for capa, ts in por.items():
                v = viejo[I[ts, 1]].ravel()
                p, u = m['p'][v], m['uv'][v].astype(float).copy()
                for i3, t in enumerate(ts):
                    uv = nueva[t][1]
                    if uv:
                        r = np.array([-n[t, 2], 0, n[t, 0]]) / np.hypot(n[t, 0], n[t, 2])
                        for c in range(3 * i3, 3 * i3 + 3):
                            u[c] = uv(p[c] @ r, p[c][1])
                    elif nom[t].startswith('f_') and capa in MURO.values():
                        r = np.array([-n[t, 2], 0, n[t, 0]]) / np.hypot(n[t, 0], n[t, 2])
                        for c in range(3 * i3, 3 * i3 + 3):
                            u[c] = p[c] @ r / 4, -p[c][1] / 4
                    u[3 * i3:3 * i3 + 3] -= np.floor(u[3 * i3:3 * i3 + 3].min(0))
                nuevas.append(dict(m, k=donde[capa], p=p, n=m['n'][v], uv=u, l=np.full(len(v), R[donde[capa]].index(capa)), f=np.arange(len(v)).reshape(-1, 3)))
            m['f'] = viejo
            ii = I[cambia[i], 1]
            m['f'][ii] = m['f'][ii][:, :1]
        if nuevas or any(N[i][0] == f for i in cambia):
            guarda(f, une(L, nuevas))
    assert not piezas, list(piezas)
    # Luces de noche: siguen al dibujo nuevo.
    Kf, L, hechas = cKDTree(cen[[p[0] for p in planos]]), lee(PISTA / 'luces.bin'), 0
    otras = cKDTree(cen[es & np.char.startswith(nom, 'f_')])
    extra = []
    for m in L:
        c = m['p'][m['f']].mean(1)
        d, j = Kf.query(c, distance_upper_bound=.3)
        ii = np.flatnonzero(d <= otras.query(c, distance_upper_bound=.3)[0] + 1e-6)
        ii = ii[np.isfinite(d[ii])]
        for i in ii:
            t, r, uv, tipo = planos[j[i]]
            v = m['f'][i].copy()
            if nom[t].startswith('f_pb') or tipo == 'd':
                pass
            else:
                r = np.array([-n[t, 2], 0, n[t, 0]]) / np.hypot(n[t, 0], n[t, 2])
                u = np.array([uv(x @ r, x[1]) for x in m['p'][v]])
                extra.append(dict(m, p=m['p'][v], n=m['n'][v], uv=u - np.floor(u.min(0)), l=np.full(3, R['l'].index('luz_med_' + tipo)), f=np.arange(3)[None]))
                hechas += 1
            m['f'][i] = v[0]
    W = Piezas(dict(R, a=R['l'], b=[], c=[]))
    for Q, u, q, tipo in luces:
        W.cara(Q, u, q, 'luz_med_' + tipo, L[0]['t'])
    for x in W.mallas().values():
        extra += [dict(m, k='l') for m in x]
    guarda(PISTA / 'luces.bin', une(L, extra))
    print('caras', len(nueva), 'piezas viejas', int(fuera.sum()), 'triangulos nuevos', 2 * sum(map(len, Z.caras.values())), 'luces', hechas, len(luces))
    for k, v in caras.items():
        print(k, [(w[7], round(w[4] - w[3])) for w in v])



def tapas():
    """Los transformadores de los postes eran tubos sin fondo ni tapa."""
    P, F, _, I, N = carga(tipos=('cerca',))
    R = hojas()
    q = P[F]
    es = np.array([N[m][3] in R and R[N[m][3]][c] == 'concreto' for m, _, c in I])
    ancho = np.linalg.norm(np.ptp(q[:, :, [0, 2]], 1), axis=1)
    lado = es & (np.abs(np.ptp(q[:, :, 1], 1) - 1) < .015) & (np.abs(ancho - .206) < .02)
    c = q[lado]
    K = cKDTree(np.c_[c.mean(1)[:, [0, 2]], c[:, :, 1].min(1)])
    vistos, Z, n = np.zeros(len(c), bool), Piezas(R), 0
    for i in range(len(c)):
        if vistos[i]:
            continue
        ii = [j for j in K.query_ball_point(K.data[i], .62) if abs(K.data[j][2] - K.data[i][2]) < .05]
        v = c[ii].reshape(-1, 3)
        m = (v.min(0) + v.max(0)) / 2
        vistos[ii] = True
        if not np.allclose(np.hypot(v[:, 0] - m[0], v[:, 2] - m[2]), .27, atol=.02):
            continue
        ang = np.arange(8) * np.pi / 4 + np.arctan2(v[0, 2] - m[2], v[0, 0] - m[0])
        for y, u in ((v[:, 1].min(), -1), (v[:, 1].max(), 1)):
            B = np.c_[m[0] + .27 * np.cos(ang), np.full(8, y), m[2] + .27 * np.sin(ang)]
            for k in (0, 2, 4):   # el octagono en tres cuadrilateros
                Q = B[[0, k + 1, k + 2, k + 3 if k < 4 else 7]]
                Z.cara(Q, (Q[:, [0, 2]] - m[[0, 2]]) / 4 + .5, ARRIBA * u, 'concreto', 'cerca')
        n += 1
    for banda, L in Z.mallas().items():
        guarda(PISTA / f'{banda}.bin', une(lee(PISTA / f'{banda}.bin'), L))
    print('transformadores tapados', n)


if __name__ == '__main__':
    principal(json.loads(pathlib.Path(sys.argv[1]).read_text()), TABLAS[sys.argv[2]],
              sum((T for k, T in TABLAS.items() if int(k) < int(sys.argv[2])), []), REPINTA.get(sys.argv[2], ()))
    if sys.argv[2] == '7':
        tapas()
