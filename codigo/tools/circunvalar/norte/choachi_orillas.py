"""Bosques, taludes, cuneta y cabezales de alcantarilla de la via a Choachi, metros 9100 a 37000 de CHO.

Uso, desde codigo/, una sola vez, despues de lo demas de cerros/ y antes de dorso.py:
  python3 tools/circunvalar/norte/choachi_orillas.py vias.json && python3 tools/circunvalar/dorso.py vias.json cerros arregla
Las tablas se leyeron a ojo en 191 fotos de Mapillary de 2024, una cada 100 a 300 m: los metros son aproximados a unos 50 m. Entre 10700
y 11500, 13150 y 14650, y 18100 y 18450 casi no hay fotos. I y D son los costados de quien va a Choachi. Antes del metro 9300 no se toca
nada, para que el descenso de Las Monas a Bogota quede igual.
"""
import collections
import sys
import types

import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree

import autopista_orillas as autopista

orillas = autopista.orillas
orillas.patios.CERROS = orillas.ronda.CERROS = orillas.CERROS
orillas.CLASES['alto'] = ((64, 65, 70, 76, 64), 6.5, .75)       # bosque andino maduro, de copas que se tocan
orillas.CLASES['monte'] = ((96, 97, 98, 99, 100, 101, 64, 76), 4., 1.15)   # matorral alto y cerrado
# de, a, costado, clase, metros desde el asfalto, alto, filas
BOSQUES = [
    (9460, 9600, 'I', 'monte', 5, 3.6, 1), (9680, 9780, 'D', 'alto', 5, 9, 1), (9880, 10120, 'D', 'alto', 5, 8, 1), (10180, 10330, 'I', 'pino', 8, 12, 1), (10170, 10330, 'D', 'alto', 5, 9, 1),
    (10360, 10560, 'I', 'pino', 13, 10, 1), (10600, 10720, 'D', 'monte', 4.5, 5, 2), (11480, 11560, 'D', 'monte', 6, 3.2, 1), (11660, 11900, 'D', 'monte', 5, 3.4, 2), (11780, 11960, 'I', 'monte', 4.5, 5, 2),
    (11790, 11900, 'I', 'pino', 13, 11, 1), (12080, 12340, 'D', 'pino', 6, 13, 2), (12380, 12480, 'D', 'monte', 4.5, 5, 2), (12480, 12800, 'D', 'monte', 5.5, 4, 2), (12980, 13100, 'I', 'monte', 5, 4, 2),
    (13080, 13150, 'D', 'monte', 5, 3, 2), (14660, 14780, 'I', 'monte', 6, 3.4, 2), (14660, 14780, 'D', 'monte', 5.5, 4.5, 2), (15000, 15120, 'I', 'pino', 9, 10, 2), (15200, 15330, 'I', 'pino', 6, 12, 2),
    (15280, 15620, 'D', 'monte', 5, 3.6, 2), (15400, 15620, 'I', 'monte', 5, 4, 2), (15640, 15740, 'I', 'cipres', 6, 14, 2), (15700, 15820, 'D', 'monte', 8, 4, 1), (15760, 16060, 'I', 'cipres', 6, 16, 3),
    (16060, 16160, 'I', 'monte', 6, 3.4, 2), (16060, 16400, 'D', 'monte', 5, 4, 1), (16360, 16620, 'I', 'monte', 6, 3.8, 2), (16420, 16800, 'D', 'monte', 5, 3.6, 2), (16660, 16980, 'I', 'monte', 5.5, 4.4, 2),
    (16880, 16980, 'D', 'monte', 5, 4.6, 2), (16980, 17120, 'I', 'cipres', 9, 17, 2), (17060, 17260, 'D', 'monte', 5.5, 4, 2), (17160, 17660, 'I', 'monte', 5, 4.4, 2), (17340, 17700, 'D', 'monte', 5, 4.4, 2),
    (17660, 17800, 'I', 'alto', 6, 9, 1), (17700, 17740, 'I', 'pino', 9, 15, 1), (17780, 18080, 'I', 'monte', 5, 5, 2), (17800, 18100, 'D', 'monte', 4.5, 5.5, 2), (18060, 18160, 'I', 'alto', 6, 10, 2),
    (18100, 18300, 'D', 'monte', 5, 4.6, 2), (18460, 18700, 'I', 'monte', 5.5, 4.6, 2), (18500, 18880, 'D', 'alto', 5.5, 8, 1), (18860, 19060, 'I', 'alto', 6, 9, 1), (19240, 19540, 'I', 'alto', 5.5, 11, 1),
    (19260, 19560, 'D', 'alto', 5, 10, 2), (19900, 20060, 'D', 'alto', 5, 9, 1), (19900, 20060, 'I', 'monte', 6, 3.4, 1), (20280, 20360, 'I', 'alto', 8, 10, 1), (20390, 20450, 'I', 'cipres', 7, 12, 1),
    (20780, 20900, 'I', 'alto', 7, 11, 1), (21040, 21120, 'I', 'alto', 6, 11, 1), (21360, 21620, 'I', 'monte', 6, 4.4, 1), (21560, 21760, 'D', 'alto', 4.8, 10, 2), (21800, 22040, 'D', 'alto', 4.8, 9, 1),
    (21800, 22020, 'I', 'alto', 6, 8, 1), (22260, 22360, 'I', 'alto', 5.5, 9, 1), (22280, 22640, 'D', 'monte', 6, 6, 2), (22430, 22450, 'I', 'pino', 7, 16, 1), (22680, 22860, 'I', 'pino', 7, 16, 1),
    (22680, 22820, 'D', 'pino', 6.5, 15, 1), (23180, 23280, 'I', 'monte', 7, 6, 2), (23620, 23720, 'D', 'monte', 5, 4.4, 1), (23660, 23780, 'I', 'alto', 7, 8, 1), (24020, 24140, 'I', 'alto', 6, 8, 1),
    (24080, 24180, 'D', 'monte', 6.5, 7, 2), (24180, 24340, 'I', 'alto', 6, 9, 1), (24460, 24680, 'D', 'alto', 7, 9, 1), (24460, 24660, 'I', 'alto', 6, 8, 1), (24720, 24920, 'I', 'alto', 9, 10, 1),
    (24780, 24960, 'D', 'alto', 8, 10, 1), (25000, 25560, 'D', 'alto', 5, 10, 1), (25000, 25640, 'I', 'alto', 6, 12, 1), (25780, 25960, 'D', 'alto', 5, 10, 1), (25780, 25860, 'I', 'alto', 5, 9, 1),
    (26000, 26180, 'I', 'alto', 6, 11, 1), (26000, 26180, 'D', 'alto', 5, 9, 1), (26280, 26480, 'D', 'alto', 6, 10, 1), (26480, 26760, 'I', 'alto', 7, 9, 1), (26770, 26880, 'I', 'alto', 6, 13, 2),
    (27160, 27260, 'I', 'alto', 6, 13, 1), (27380, 27480, 'D', 'cipres', 6, 11, 1), (27780, 28000, 'D', 'euc', 6, 16, 1), (28380, 28480, 'D', 'euc', 8, 14, 1), (28780, 28900, 'D', 'alto', 6, 9, 1),
    (28880, 28980, 'I', 'alto', 5.5, 7, 2), (28980, 29080, 'D', 'alto', 6, 8, 2), (29180, 29260, 'I', 'euc', 6, 15, 1), (29360, 29480, 'I', 'euc', 5.5, 16, 2), (29460, 29580, 'D', 'alto', 5, 9, 2),
    (29560, 29680, 'I', 'alto', 5, 9, 2), (29700, 29800, 'D', 'alto', 8, 8, 1), (29780, 29960, 'I', 'euc', 5.5, 15, 2), (30060, 30200, 'I', 'euc', 6, 14, 1), (30080, 30240, 'D', 'alto', 7, 9, 2),
    (30600, 30760, 'I', 'pino', 6, 16, 2), (30600, 30760, 'D', 'alto', 7, 9, 2), (30820, 30880, 'D', 'alto', 7, 9, 2), (30900, 30930, 'I', 'pino', 7, 13, 1), (31180, 31260, 'I', 'alto', 5.5, 6, 1),
    (31280, 31380, 'D', 'alto', 6, 11, 1), (31480, 31560, 'D', 'alto', 7, 12, 1), (31600, 31760, 'I', 'alto', 5, 9, 2), (31600, 31760, 'D', 'alto', 6, 10, 1), (31880, 32060, 'I', 'alto', 7, 10, 2),
    (31960, 32180, 'D', 'alto', 6, 10, 1), (32100, 32240, 'I', 'alto', 5.5, 12, 2), (32260, 32440, 'I', 'euc', 6, 14, 1), (32380, 32560, 'D', 'monte', 7.5, 6, 2), (32560, 32760, 'D', 'alto', 8.5, 10, 2),
    (32580, 32760, 'I', 'alto', 5, 8, 2), (32780, 32980, 'I', 'alto', 5, 11, 2), (32780, 32900, 'D', 'alto', 5, 10, 2), (33020, 33060, 'D', 'pino', 9, 13, 1), (33080, 33180, 'I', 'alto', 5, 11, 2),
    (33260, 33560, 'I', 'alto', 5, 11, 2), (33380, 33560, 'D', 'alto', 7, 8, 1), (33580, 33680, 'D', 'alto', 5.5, 9, 1), (33680, 33780, 'D', 'monte', 5, 5, 2), (33780, 33880, 'I', 'alto', 5, 11, 2),
    (33780, 33860, 'D', 'euc', 6, 15, 1), (33880, 33960, 'D', 'alto', 5.5, 10, 2), (34000, 34060, 'D', 'euc', 7, 15, 1), (34380, 34560, 'D', 'alto', 5, 12, 2), (34440, 34560, 'I', 'alto', 5, 13, 2),
    (34780, 34980, 'I', 'alto', 5.5, 12, 2), (34780, 34960, 'D', 'alto', 5, 11, 2), (35000, 35160, 'I', 'alto', 5, 12, 2), (35080, 35160, 'D', 'euc', 6, 14, 1), (35180, 35260, 'I', 'alto', 5, 11, 1),
    (35280, 35440, 'D', 'alto', 5, 10, 1), (35400, 35860, 'I', 'alto', 5, 13, 2), (35440, 35680, 'D', 'alto', 5, 14, 2), (35880, 36080, 'I', 'alto', 5, 11, 1), (35960, 36240, 'D', 'alto', 5.5, 11, 2),
    (36260, 36440, 'I', 'alto', 5, 9, 1), (36440, 36560, 'D', 'alto', 6, 10, 1), (36640, 36760, 'I', 'alto', 6, 10, 1), (36860, 36940, 'D', 'alto', 8, 10, 1)]
# La cuneta de concreto corre al pie del corte, casi siempre a la derecha
CUNETA = [(9160, 9240, 'D'), (9660, 9780, 'D'), (13060, 13160, 'D'), (15260, 15640, 'D'), (16060, 16420, 'D'), (16880, 17340, 'D'), (17660, 18760, 'D'), (18860, 19080, 'D'), (19140, 19560, 'D'), (21800, 22700, 'D'),
          (23180, 23460, 'D'), (23940, 24220, 'D'), (24560, 24700, 'D'), (25000, 25560, 'D'), (25980, 26320, 'D'), (26780, 27020, 'D'), (28060, 28300, 'D'), (28780, 29060, 'D'), (29280, 29560, 'D'), (30000, 30260, 'D'),
          (30600, 31180, 'D'), (31360, 31660, 'D'), (32160, 32760, 'D'), (33360, 33560, 'D'), (34380, 34560, 'D'), (36060, 36240, 'D')]
CUNETA = [c for c in CUNETA if c[0] > 9300]
TAPIAS = [(29285, 29345, 'D', 1.3, 2.2, 'piedra', False), (34410, 34450, 'D', 1.5, 3.4, 'piedra', False)]
SETOS = [(35190, 35290, 'D', 1.6, 4, 1.4), (33690, 33770, 'D', 3.2, 4.4, 1.6)]
# de, a, costado, alto, cuanto se recuesta por metro de alto, textura
TALUDES = [(18885, 19075, 'D', 9, .14, 'roca'), (19150, 19240, 'D', 9, .12, 'roca'), (22985, 23045, 'D', 6, .2, 'roca'), (24010, 24075, 'D', 7, .12, 'roca'), (24185, 24235, 'D', 8, .1, 'roca'),
           (24725, 24775, 'D', 8, .3, 'roca'), (32265, 32345, 'D', 5, .2, 'roca'), (32480, 32535, 'D', 4, .35, 'roca')]
# metro y costado de cada cabezal amarillo de alcantarilla, con su poste
CABEZALES = [(15305, 'D'), (15895, 'I'), (16110, 'I'), (17110, 'I'), (18110, 'D'), (19410, 'D'), (19415, 'I'), (20800, 'I'), (21715, 'I'), (22510, 'I'), (25055, 'D'), (25910, 'D'), (27020, 'D'), (27025, 'I'), (28045, 'D'),
             (29015, 'D'), (29312, 'I'), (30185, 'D'), (31640, 'D'), (32512, 'D'), (32516, 'I'), (33912, 'D'), (34412, 'D')]


def cabezales(Z, V, cuenta):
    for m, lado in CABEZALES:
        s, P, n, ok = orillas.libre(V, m, m + 2, lado, 1.55, 2.)
        if not ok.all():
            continue
        c, t, y = P.mean(0), P[1] - P[0], P[:, 1]
        t = t[[0, 2]] / np.hypot(t[0], t[2])
        Z.caja(c[[0, 2]], t, 1.9, .32, y.min() - .3, y.mean() + .5, 'i_qamar')
        e = c[[0, 2]] - t * .8
        for a, b, piel in ((.5, 1.0, 'f_blanco'), (1.0, 1.14, 'metal_osc'), (1.14, 1.5, 'f_blanco')):
            Z.caja(e, t, .11, .11, y.mean() + a, y.mean() + b, piel)
        Z.choque(np.array([c - np.r_[t[0], 0, t[1]] * .95, c + np.r_[t[0], 0, t[1]] * .95]), .5, 0)
        cuenta['cabezales'] += 1


def escalon(vias, cuenta):
    """Al pie de los cortes el terreno subia en dientes de sierra, desde el asfalto mismo en unas filas y 1,3 m mas afuera en otras.
    Parte esas aristas para que haya siempre una franja plana junto a la calzada, como en las fotos. No toca donde hay senales o postes."""
    V = orillas.patios.Via(vias, 'CHO')
    eje = cKDTree(np.c_[V.x, V.z])
    B = {1: V.b(V.s, 1), -1: V.b(V.s, -1)}
    for f in V.archivos:
        mallas, toco = orillas.lee(f), []
        objetos = [m['p'] for m in mallas if m['t'] == 'cerca' and len(m['p'])]
        objetos = cKDTree(np.vstack(objetos)[:, [0, 2]]) if objetos else None
        for m in mallas:
            if m['t'] != 'suelo' or not (m['k'] == 'a' or m['k'].startswith('o-')) or not len(m['f']):
                continue
            d, i = eje.query(m['p'][:, [0, 2]])
            lado = (m['p'][:, 0] - V.x[i]) * np.cos(V.h[i]) + (m['p'][:, 2] - V.z[i]) * np.sin(V.h[i])
            fuera, alto = abs(lado) - np.where(lado > 0, B[1][i], B[-1][i]), m['p'][:, 1] - V.y[i]
            vale = (V.s[i] > 9450) & (V.s[i] < 37000) & (d < 16)
            pie, arriba = vale & (abs(fuera) < 1) & (abs(alto) < .45), vale & (fuera > 2) & (alto > .9)
            P, N, U, L = (list(m[q]) for q in ('p', 'n', 'uv', 'l'))
            pie, arriba, fuera = list(pie), list(arriba), list(fuera)
            caras, hechas, puestos, viejas = [], [], {}, []
            for c in m['f'].tolist():
                if not (any(pie[q] for q in c) and any(arriba[q] for q in c)):
                    hechas.append(c)
                    continue
                caras.append(c)
                viejas.append([P[q] for q in c])
            while caras:
                c = caras.pop()
                for k in range(3):
                    a, b, o = c[k], c[(k + 1) % 3], c[(k + 2) % 3]
                    if not (pie[a] and arriba[b] or pie[b] and arriba[a]):
                        continue
                    g, h = (a, b) if pie[a] else (b, a)
                    if (g, h) not in puestos:
                        u = np.clip(1.3 / max(fuera[h] - fuera[g], .1), .1, .8)
                        p = P[g] * (1 - u) + P[h] * u
                        puestos[g, h] = None
                        # Lo decide la arista y no el triangulo: los dos vecinos hacen lo mismo y no queda grieta.
                        if objetos is None or objetos.query(p[[0, 2]])[0] > .9:
                            p[1] = P[g][1] - .12
                            puestos[g, h] = len(P)
                            P.append(p), N.append(N[g]), U.append(U[g] * (1 - u) + U[h] * u), L.append(L[h])
                            pie.append(False), arriba.append(False), fuera.append(fuera[g] + 1.3)
                    x = puestos[g, h]
                    if x is not None:
                        caras += [[a, x, o], [x, b, o]]
                        break
                else:
                    hechas.append(c)
            toco += viejas
            cuenta['triangulos de la franja plana'] += len(hechas) - len(m['f'])
            m.update(p=np.array(P), n=np.array(N), uv=np.array(U), l=np.array(L), f=np.array(hechas))
        if toco:
            T = np.array(toco)[..., [0, 2]]
            centros = cKDTree(T.mean(1))
            for m in mallas:   # los flecos pegados al terreno viejo quedarian en el aire
                if m['k'] == 'bordes' and len(m['f']):
                    X3 = m['p'][m['f']][..., [0, 2]]
                    c = np.concatenate([X3.mean(1)] + [X3.mean(1) * .1 + X3[:, e] * .9 for e in range(3)])
                    _, j = centros.query(c, k=min(8, len(T)))
                    Q = T[j.reshape(len(c), -1)]
                    w = [(Q[:, :, (e + 1) % 3, 0] - Q[:, :, e, 0]) * (c[:, None, 1] - Q[:, :, e, 1]) - (Q[:, :, (e + 1) % 3, 1] - Q[:, :, e, 1]) * (c[:, None, 0] - Q[:, :, e, 0]) for e in range(3)]
                    dentro = (np.all([x >= -.01 for x in w], 0) | np.all([x <= .01 for x in w], 0)).any(1).reshape(4, -1).any(0)
                    m['f'] = m['f'][~dentro]
                    cuenta['triangulos de flecos viejos'] += int(dentro.sum())
            orillas.guarda(f, mallas)


VERDE = ('pasto', 'bosque', 'tierra', 'monte', 'paramo', 'prado', 'roca', 'roca_clara', 'hojarasca')


def hunde(V, m, cuenta):
    """El terreno viejo asomaba en punta delante de los cortes de roca: baja hasta quedar detras de ellos."""
    if m['t'] != 'suelo' or m['k'] != 'a' or not len(m['p']):
        return
    lejos, i = cKDTree(np.c_[V.x, V.z]).query(m['p'][:, [0, 2]])
    verde = np.isin(m['l'], [V.R['a'].index(n) for n in ('pasto', 'bosque', 'tierra', 'monte', 'paramo', 'prado', 'roca', 'roca_clara') if n in V.R['a']])
    lado = (m['p'][:, 0] - V.x[i]) * np.cos(V.h[i]) + (m['p'][:, 2] - V.z[i]) * np.sin(V.h[i])
    for de, a, _, alto, recuesta, _ in TALUDES:
        b = V.b(np.array([(de + a) / 2]), 1)[0]
        k = verde & (V.s[i] > de + 2) & (V.s[i] < a - 2) & (lado > b + .5) & (lado < b + 5.5 + recuesta * alto) & (lejos < 20) & (m['p'][:, 1] > V.y[i] - .3)
        m['p'][k, 1] = V.y[i][k] - .3
        cuenta['puntos de terreno hundidos'] += int(k.sum())


def suaviza(vias, cuenta):
    """Una sola normal por punto en el terreno y la roca junto a la via: los taludes se veian como triangulos duros. No agrega nada."""
    V = orillas.patios.Via(vias, 'CHO')
    eje = cKDTree(np.c_[V.x, V.z])
    capas = [V.R['a'].index(n) for n in ('pasto', 'bosque', 'tierra', 'monte', 'paramo', 'prado', 'roca', 'roca_clara', 'hojarasca') if n in V.R['a']]
    for f in V.archivos:
        mallas, cambia = orillas.lee(f), False
        for tipo in ('suelo', 'medio'):   # el terreno esta repartido entre la lamina comun y las ortofotos: se sueldan juntas
            M = [m for m in mallas if m['t'] == tipo and (m['k'] == 'a' or m['k'].startswith('o-')) and len(m['f'])]
            if not M:
                continue
            P, N = np.vstack([m['p'] for m in M]), np.vstack([m['n'] for m in M]).astype(float)
            d, i = eje.query(P[:, [0, 2]])
            k = np.concatenate([np.isin(m['l'], capas) if m['k'] == 'a' else np.ones(len(m['p']), bool) for m in M]) & (d < 45) & (V.s[i] > 9450)
            if not k.any():
                continue
            desde = np.cumsum([0] + [len(m['p']) for m in M])
            F = np.vstack([m['f'] + o for m, o in zip(M, desde)])
            F = F[k[F].all(1)]
            c = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]])
            c *= np.sign((c * N[F].sum(1)).sum(1))[:, None]   # el sentido de las caras no es parejo: manda la normal que ya tenian
            arbol = cKDTree(P)
            pares = arbol.query_pairs(.06, output_type='ndarray')
            punto = connected_components(coo_matrix((np.ones(len(pares)), pares.T), (len(P), len(P))))[1]
            suma = np.zeros((punto.max() + 1, 3))
            for j in range(3):
                np.add.at(suma, punto[F[:, j]], c)
            n = suma[punto]
            largo = np.linalg.norm(n, axis=1)
            k &= largo > 1e-6
            N[k] = np.round(n[k] / largo[k, None] * 127)
            for m, o in zip(M, desde):
                m['n'] = N[o:o + len(m['p'])].astype(m['n'].dtype)
            cuenta['normales suavizadas'] += int(k.sum())
            cambia = True
        if cambia:   # los parches de tierra y pasto pegados encima llevan la misma luz del terreno
            T = [(m['p'], m['n']) for m in mallas if (m['k'] == 'a' or m['k'].startswith('o-')) and m['t'] == 'suelo' and len(m['p'])]
            P, N = np.vstack([x for x, _ in T]), np.vstack([x for _, x in T])
            arbol = cKDTree(P)
            for m in mallas:
                if m['k'] != 'bordes' or not len(m['p']):
                    continue
                d, i = eje.query(m['p'][:, [0, 2]])
                k = (d < 45) & (V.s[i] > 9450)
                d, j = arbol.query(m['p'][k], k=4)
                n = (N[j] / np.maximum(d, .05)[..., None] ** 2).sum(1)
                m['n'][k] = np.round(n / np.maximum(np.linalg.norm(n, axis=1), 1e-9)[:, None] * 127)
            orillas.guarda(f, mallas)


X = types.SimpleNamespace(BOSQUES=BOSQUES, TAPIAS=TAPIAS, SETOS=SETOS, TALUDES=TALUDES, BARANDAS=[])


def ademas(Z, V, g, cuenta):
    cabezales(Z, V, cuenta)
    return autopista.ademas(Z, V, g, cuenta, X)


if __name__ == '__main__':
    autopista.libres('CHO', [(a, b, l, 2.5 + r * h) for a, b, l, h, r, _ in TALUDES] + [(a, b, l, d + 1.5) for a, b, l, _, d, *_ in TAPIAS + SETOS] + [(m - 2, m + 4, l, 3) for m, l in CABEZALES])
    cuenta = collections.Counter()
    escalon(sys.argv[1], cuenta)
    sin_cerca = [(a, b, l, d + 1) for a, b, l, _, d, *_ in TAPIAS + SETOS] + [(a, b, l, 7) for a, b, l, c, *_ in BOSQUES if c == 'monte']
    orillas.principal(sys.argv[1], (9250, 37050), dict(ANDEN=[], CUNETA=CUNETA, BOSQUES=BOSQUES, TAPIAS=TAPIAS, SETOS=SETOS, ademas=ademas, malla=hunde, sin_cerca=sin_cerca, cuneta=dict(piel='asfalto_liso', raso=.25)), 'CHO')
    suaviza(sys.argv[1], cuenta)
    print(dict(cuenta))
