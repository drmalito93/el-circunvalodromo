"""Muros bajos, barandas, rejas y murales del costado izquierdo, medidos en fotos cada 10 a 40 m.

Uso, desde codigo/ y una sola vez sobre el mapa que dejo separador.py:
  python3 tools/circunvalar/izquierda.py vias.json corte
frentes.py solo sabe del costado derecho. Aqui cada calzada se lee al reves (`Espejo`), asi que su izquierda pasa a ser la derecha y sirven
las mismas reglas. En TABLA los metros son los de siempre. Despues va dorso.py `arregla repaso`.
"""
import collections
import sys

import numpy as np
from scipy.ndimage import gaussian_filter
from scipy.spatial import cKDTree

import frentes
import ronda
from bordes import PISTA, Piezas, Via, alza, guarda, lee, suave
from mundo import archivos, une
from separador import recorte

O, C, P_, T, M = 'ladrillo', 'concreto_muro', 'i_mampos', 'muro_tag', 'piedra'
# calzada, desde, hasta, que, metros del borde al muro, alto, extras. Un alto (a, b) va de a a b.
TABLA = [
    ('S', 6356, 6386, 'contiene', 3, 2.2, dict(piel=T)),
    ('S', 6578, 6728, 'piso', 0, 2, {}),
    ('S', 6518, 6728, 'contiene', 2.1, .6, dict(piel=C, cambia=1, hasta=1.6, plano=1.7)),
    ('S', 6518, 6606, 'contiene', 4, 2.9, dict(piel='graf_muro', fila=0)),
    ('S', 6652, 6728, 'contiene', 4, (5.1, 3.2), dict(piel=C, letras=('VIVXSLXSQUEREMOS', 6659, 6725.5))),
    ('S', 7158, 7196, 'contiene', 1.2, 2.1, dict(piel=M)),
    ('S', 7974, 8002, 'contiene', 3, 1.3, dict(piel=P_)),
    ('S', 8364, 8476, 'contiene', .6, .55, dict(piel=C)),
    ('S', 8568, 8652, 'contiene', 1.5, 1.35, dict(piel=M)),
    ('S', 8748, 8852, 'contiene', .6, .8, dict(piel=C)),
    ('S', 8852, 8992, 'contiene', .6, .6, dict(piel=C)),
    ('S', 9014, 9050, 'contiene', .5, .4, dict(piel=C)),
    ('S', 9254, 9388, 'contiene', .6, .6, dict(piel=P_)),
    ('S', 9400, 9500, 'contiene', .5, .35, dict(piel=C)),
    ('S', 9560, 9624, 'contiene', .5, .35, dict(piel=C)),
    ('S', 9796, 9834, 'contiene', .7, 1.8, dict(piel=M)),
    ('S', 9954, 10068, 'contiene', .5, 1, dict(piel=T, meseta=2.6, baranda=1, cambia=1, hasta=4)),
    ('S', 10098, 10166, 'contiene', .5, (2.3, .9), dict(piel=P_, baranda=1)),
    ('S', 10168, 10206, 'baranda', .6, 1, {}),
    ('S', 10734, 10768, 'contiene', .7, (2.7, .9), dict(piel=P_)),
    ('S', 10786, 10882, 'contiene', 2.4, 1.9, dict(piel='graf_otro', fila=0)),
    ('S', 11058, 11092, 'contiene', 5, 2.8, dict(piel=T)),
    ('S', 11538, 11572, 'contiene', 2.2, 1.7, dict(piel=M)),
    ('S', 11838, 11872, 'contiene', .5, .5, dict(piel=C)),
    ('S', 11874, 11902, 'contiene', 1.4, 1.7, dict(piel=T)),
    ('N', 84, 130, 'muro', 1.4, .55, dict(piel=O, cambia=1)),
    ('N', 134, 176, 'alambre', 1.8, 1.7, {}),
    ('N', 200, 322, 'alambre', 2, 1.7, {}),
    ('N', 440, 480, 'alambre', 2.4, 1.6, {}),
    ('N', 654, 726, 'tela', 1.9, .6, dict(cambia=1)),
    ('N', 728, 804, 'contiene', 1.9, 2.4, dict(piel='graf_muro', fila=0, cambia=1, hasta=1.5)),
    ('N', 926, 962, 'baranda', 1.7, 1, dict(cambia=1)),
    ('N', 912, 962, 'piso', 0, 1.5, {}),
    ('N', 1086, 1214, 'verja', 2.1, 2.2, dict(cambia=1)),
    ('N', 1288, 1366, 'verja', 1.7, 2.2, dict(cambia=1)),
    ('N', 1368, 1600, 'baranda', .5, 1, dict(cambia=1)),
    ('N', 2528, 2572, 'muro', 1.9, .6, dict(piel=O, cambia=1)),
    ('N', 2696, 2806, 'baranda', .5, .95, dict(cambia=1)),
    ('N', 2696, 2764, 'verja', 1.9, 1.7, {}),
    ('N', 3002, 3046, 'muro', 2, .5, dict(piel=O, detras=1.3, cambia=1)),
    ('N', 3088, 3134, 'muro', 1.9, .75, dict(piel=O, cambia=1)),
]
# calzada, desde, hasta, metros entre arbol y arbol, distancia al borde: los bosques que se ven detras de esas rejas
ARBOLES = [('N', 84, 480, 3, (3.4, 9)), ('N', 654, 840, 5, (3.4, 7)), ('N', 926, 970, 4, (3.4, 7)), ('N', 1086, 1366, 5, (3.4, 8)),
           ('N', 1368, 1590, 5, (4, 10)), ('N', 2500, 2610, 5, (3.4, 7)), ('N', 3620, 3780, 3, (5, 13))]


azar = np.random.default_rng(5)


class Espejo(Via):
    """La misma calzada recorrida al contrario: lo que era izquierda queda a la derecha y los metros van en negativo."""

    def __init__(self, v):
        self.s, self.x, self.y, self.z, self.h = -v.s[::-1], v.x[::-1], v.y[::-1], v.z[::-1], v.h[::-1] + np.pi
        self.alto, self.tipo, self.ancho, self.paso = v.alto[::-1, ::-1], v.tipo[::-1, ::-1], v.ancho, v.paso
        self.arbol = cKDTree(np.c_[self.x, self.z])
        b = v.borde['I'][::-1].copy()
        # Donde la calzada se ensancha, corte.mjs no da borde: es lo primero que no es asfalto, hasta 9 m.
        n0 = int(round(self.ancho / self.paso))
        for i in np.flatnonzero(~np.isfinite(b)):
            fuera = np.flatnonzero(self.tipo[i, n0 + 8:n0 + int(9 / self.paso)] != 2)
            if len(fuera):
                b[i] = (fuera[0] + 8) * self.paso
        self.borde, self.otra = {'D': b, 'I': v.borde['D'][::-1]}, {'D': v.otra['I'][::-1], 'I': v.otra['D'][::-1]}


def liso(Z, a, b, c, d, n, textura, uv):
    """Cara de un solo color: todas sus esquinas salen del mismo punto de la textura."""
    Z.cara([a, b, c, d], np.array(uv) + [[0, 0], [.01, 0], [.01, .01], [0, .01]], n, textura, 'medio')


LETRAS = {   # poligonos convexos en una caja de 1 x 1, con y hacia arriba
    'V': [[(0, 1), (.32, 1), (.62, 0), (.34, 0)], [(.68, 1), (1, 1), (.66, 0), (.38, 0)]],
    'I': [[(.33, 0), (.67, 0), (.67, 1), (.33, 1)], [(.08, 0), (.92, 0), (.92, .27), (.08, .27)], [(.08, .73), (.92, .73), (.92, 1), (.08, 1)]],
    'X': [[(0, 1), (.32, 1), (1, 0), (.68, 0)], [(.68, 1), (1, 1), (.32, 0), (0, 0)]],
    'S': [[(0, .8), (1, .8), (1, 1), (.1, 1)], [(0, .4), (.32, .4), (.32, .9), (0, .9)], [(0, .4), (1, .4), (1, .6), (0, .6)], [(.68, .1), (1, .1), (1, .6), (.68, .6)], [(0, 0), (.9, 0), (1, .2), (0, .2)]],
    'L': [[(0, 0), (.32, 0), (.32, 1), (0, 1)], [(0, 0), (.95, 0), (.95, .24), (0, .24)]],
    'Q': [[(0, .1), (.32, .1), (.32, .9), (0, .9)], [(.68, .1), (1, .1), (1, .9), (.68, .9)], [(0, .78), (1, .78), (.9, 1), (.1, 1)], [(.1, 0), (.9, 0), (1, .22), (0, .22)], [(.55, .3), (.7, .4), (1, 0), (.75, 0)]],
    'U': [[(0, .1), (.32, .1), (.32, 1), (0, 1)], [(.68, .1), (1, .1), (1, 1), (.68, 1)], [(.1, 0), (.9, 0), (1, .24), (0, .24)]],
    'E': [[(0, 0), (.32, 0), (.32, 1), (0, 1)], [(0, 0), (.95, 0), (.95, .22), (0, .22)], [(0, .39), (.85, .39), (.85, .61), (0, .61)], [(0, .78), (.95, .78), (.95, 1), (0, 1)]],
    'R': [[(0, 0), (.32, 0), (.32, 1), (0, 1)], [(0, .8), (1, .8), (.9, 1), (0, 1)], [(.68, .45), (1, .45), (1, .85), (.68, .85)], [(0, .4), (.95, .4), (1, .58), (0, .58)], [(.4, .42), (.72, .42), (1, 0), (.68, 0)]],
    'M': [[(0, 0), (.27, 0), (.27, 1), (0, 1)], [(.73, 0), (1, 0), (1, 1), (.73, 1)], [(0, 1), (.27, 1), (.62, .42), (.38, .42)], [(.73, 1), (1, 1), (.62, .42), (.38, .42)]],
    'O': [[(0, .1), (.32, .1), (.32, .9), (0, .9)], [(.68, .1), (1, .1), (1, .9), (.68, .9)], [(0, .78), (1, .78), (.9, 1), (.1, 1)], [(.1, 0), (.9, 0), (1, .22), (0, .22)]],
}


def letrero(Z, P, n, s, alto, texto, a, b):
    """Fondo oscuro y letras blancas de todo el alto del muro. `s` va en negativo, asi que se lee de -s menor a mayor."""
    S, orden = -s[::-1], slice(None, None, -1)
    en = lambda x: tuple(np.array([np.interp(x, S, A[orden][:, k]) for k in range(3)]) for A in (P, n)) + (np.interp(x, S, alto[orden]),)
    def punto(x, y, fuera):
        p, w, h = en(x)
        return p + w * fuera + [0, y * h, 0]
    corte = np.arange(a - .5, b + .5, 2.)
    for x0, x1 in zip(corte, np.r_[corte[1:], b + .5]):
        Z.cara([punto(x0, 0, .115), punto(x1, 0, .115), punto(x1, 1, .115), punto(x0, 1, .115)], [[x0 / 8, .97], [x1 / 8, .97], [x1 / 8, .53], [x0 / 8, .53]], en(x0)[1], 'mural2', 'medio')
    paso = (b - a) / len(texto)
    for i, letra in enumerate(texto):
        for j, poli in enumerate(LETRAS.get(letra, [])):
            q = [punto(a + (i + .03 + .94 * x) * paso, .005 + .985 * y, .13 + .004 * j) for x, y in poli]
            Z.cara(q, [[(a + (i + x) * paso) / 8, .47 - y * .44] for x, y in poli], en(a + i * paso)[1], 'mural2', 'medio')


GRIS = 'mural2', (.4, .75)   # el concreto pintado de oscuro del letrero


def riel(Z, P, n, s, sube=0.):
    """Baranda vieja de la avenida: postes gruesos de concreto y tres largueros, el de arriba amarillo y negro."""
    P = alza(P, sube)
    for i in range(len(P)):
        t = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)])[[0, 2]]
        t = t / np.hypot(*t)
        if i % 2 == 0:
            T, N, u = np.array([t[0], 0, t[1]]) * .13, np.array([-t[1], 0, t[0]]) * .15, np.array([0, 1., 0])
            for a, b in ((T, N), (N, -T), (-T, -N), (-N, T)):
                liso(Z, P[i] + a - b - u * .35, P[i] + a + b - u * .35, P[i] + a + b + u * 1.02, P[i] + a - b + u * 1.02, a, *GRIS)
            liso(Z, *(P[i] + u * 1.02 + w for w in (T - N, T + N, N - T, -T - N)), u, *GRIS)
        if i == len(P) - 1:
            break
        a, b, u = P[i], P[i + 1], np.array([0, 1., 0])
        for y, h, g in ((.3, .13, .07), (.6, .13, .07), (.88, .15, .09)):
            color = (('amarillo_negro', (.215, .62)) if i % 2 else GRIS) if y > .8 else GRIS
            for w in (n[i], -n[i]):
                liso(Z, a + w * g + u * y, b + w * g + u * y, b + w * g + u * (y + h), a + w * g + u * (y + h), w, *color)
            for q, w in ((y, -u), (y + h, u)):
                liso(Z, a - n[i] * g + u * q, b - n[i] * g + u * q, b + n[i] * g + u * q, a + n[i] * g + u * q, w, *color)
    Z.choque(P, 1, 0)


def contiene(Z, K, v, ii, e, P, n, s, alto, x):
    """Muro que aguanta el talud: parejo por arriba, y detras el pasto llega hasta su filo."""
    if 'meseta' in x:   # el talud arranca en el sardinel: el muro se pega a la calzada para taparlo
        P, e = P + n * .32, e - .32
    a, b = alto if isinstance(alto, tuple) else (alto, alto)
    r = x['tramo']
    h = np.interp(-s, r, (a, b))   # -s son los metros de la calzada
    q = np.arange(.2, x.get('plano', x.get('meseta', 5)) + .01, .3)
    X, Zz = v.pone(ii[:, None], e[:, None] + q, 'D')
    f, t = K.pisos.rayo(np.c_[X.ravel() + .003, np.repeat(v.y[ii] + 12, len(q)), Zz.ravel() + .004], np.tile([0, -1., 0], (X.size, 1)))
    y = np.where(f >= 0, np.repeat(v.y[ii] + 12, len(q)) - t, np.nan).reshape(X.shape)
    y = np.where(np.isfinite(y), y, P[:, 1:2])
    if 'meseta' in x:   # el filo de arriba es la vereda que ya existe
        h = np.maximum(h, np.nanmax(y, 1) - P[:, 1] + .12)
    h = suave(h)
    cima, g, piel = P[:, 1] + h, .11, x['piel']
    largo, alto_tex = (16, 8) if piel.endswith('_tag') else (4, 4)
    pie = np.minimum(P[:, 1] - .4, y[:, 0] - .3)
    for w in (1, -1):
        B = P + n * g * w
        A0, A1 = np.c_[B[:, 0], pie, B[:, 2]], np.c_[B[:, 0], cima, B[:, 2]]
        if 'fila' in x:   # una de las tres filas de grafitis de la hoja; lo enterrado, en concreto
            Z.cinta(A0, np.c_[B[:, 0], P[:, 1] + .02, B[:, 2]], -w * s / 4, 1, .9, n * w, C, 'medio')
            Z.cinta(np.c_[B[:, 0], P[:, 1] + .02, B[:, 2]], A1, -w * s / 16, (x['fila'] + .98) / 3, (x['fila'] + .02) / 3, n * w, piel, 'medio')
        else:
            Z.cinta(A0, A1, -w * s / largo, 1 + (P[:, 1] - pie) / alto_tex, 1 - h / alto_tex, n * w, piel, 'medio')
    F, D = np.c_[P[:, 0], cima, P[:, 2]] + n * (g + .03), np.c_[P[:, 0], cima, P[:, 2]] - n * (g + .03)
    Z.cinta(F, D, s / 4, 0, .07, [0, 1, 0], 'concreto', 'medio')
    for j, o in ((0, -1), (-1, 1)):
        t, c, d = P[1] - P[0] if j == 0 else P[-1] - P[-2], P[j] + n[j] * g, P[j] - n[j] * g
        Z.cara([[c[0], pie[j], c[2]], [d[0], pie[j], d[2]], [d[0], cima[j], d[2]], [c[0], cima[j], c[2]]], [[0, 1], [.05, 1], [.05, 1 - h[j] / 4], [0, 1 - h[j] / 4]], t * o, 'concreto', 'medio')
    Z.choque(P, float(h.min()), 2 if piel in (P_, M) else 0)
    # Relleno: del filo del muro hasta donde el terreno lo alcanza, o hasta el final de la franja.
    llega = np.where((y >= cima[:, None] - .1).any(1), (y >= cima[:, None] - .1).argmax(1), len(q) - 1)
    llega = np.maximum(np.minimum(np.minimum(llega, np.r_[llega[1:], llega[-1]] + 2), np.r_[llega[0], llega[:-1]] + 2), 1)
    if 'meseta' not in x:
        k, borde = np.arange(len(ii)), np.c_[P[:, 0], cima - .04, P[:, 2]] - n * g
        antes = borde
        for c in (.5, 1.):   # dos franjas, abombadas
            u = llega * c
            X, Zz = v.pone(ii, e + q[0] + .3 * u, 'D')
            fin = y[k, llega] + .04
            alto_c = np.maximum(borde[:, 1] + (fin - borde[:, 1]) * c + (.12 if c < 1 else 0), y[k, np.round(u).astype(int)] + .04)
            esta = np.c_[X, alto_c, Zz]
            Z.cinta(antes, esta, s / 7, (c - .5) * .3, c * .3, [0, 1, 0], 'prado', x.get('suelo', 'suelo'))
            antes = esta
        for j, o in ((0, -1), (-1, 1)):   # las puntas del relleno
            t = P[1] - P[0] if j == 0 else P[-1] - P[-2]
            a, b = borde[j], antes[j]
            Z.cara([[a[0], pie[j], a[2]], [b[0], min(pie[j], b[1] - .1), b[2]], b, a], [[0, .3], [.3, .3], [.3, 0], [0, 0]], t * o, 'prado', 'medio')
    if 'letras' in x:
        letrero(Z, np.c_[P[:, 0], P[:, 1], P[:, 2]], n, s, h, *x['letras'])
    if 'baranda' in x:
        riel(Z, np.c_[P[:, 0], cima, P[:, 2]], n, s)


def tela(Z, K, v, ii, e, P, n, s, alto, x):
    """Murete de ladrillo con lona oscura entre parales."""
    frentes.muro(Z, P, n, s, alto, 'ladrillo')
    cuelga = alto + 1.05 + azar.uniform(-.06, .06, len(P))
    for w in (n, -n):
        Z.cinta(alza(P + w * .02, alto), alza(P + w * .02, cuelga), s / 3, .1, .5, w, 'metal_osc', 'medio')
    for i in range(0, len(P)):
        t = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)])[[0, 2]]
        Z.caja(P[i][[0, 2]], t / np.hypot(*t), .07, .07, P[i][1] + alto - .1, P[i][1] + alto + 1.2, 'baranda_vieja')
    Z.choque(P, alto + 1.1, 1)


def alambre(Z, K, v, ii, e, P, n, s, alto, x):
    """Postes de concreto cada dos metros y hilos de alambre."""
    for i in range(len(P)):
        t = (P[min(i + 1, len(P) - 1)] - P[max(i - 1, 0)])[[0, 2]]
        Z.caja(P[i][[0, 2]], t / np.hypot(*t), .11, .11, P[i][1] - .3, P[i][1] + alto, 'concreto')
    for y in (.35, .7, 1.05, 1.4):
        for w in (n, -n):
            Z.cinta(alza(P, y - .008), alza(P, y + .008), s / 4, .3, .31, w, 'baranda_vieja', 'cerca')
    Z.choque(P, alto, 1)


def verja(Z, K, v, ii, e, P, n, s, alto, x):
    """Reja de hierro sobre un zocalo, con parales gruesos."""
    frentes.muro(Z, P, n, s, .22, 'concreto_muro', .2)
    frentes.reja(Z, P, n, s, .22, alto - .22, 'reja_negra')
    Z.choque(P, alto, 1)


def baranda(Z, K, v, ii, e, P, n, s, alto, x):
    """La baranda va en el filo del anden: su altura se toma del lado de la calzada, no del barranco."""
    y = np.max([K.alto(*v.pone(ii, e - w, 'D'), v.y[ii] + .1) for w in (.25, .45, .6)], 0)
    y = np.clip(y, v.y[ii] - .15, v.y[ii] + .35)
    riel(Z, np.c_[P[:, 0], suave(y, 3), P[:, 2]] + n * .12, n, s)


frentes.EXTRA.update(contiene=contiene, alambre=alambre, verja=verja, tela=tela, baranda=baranda)


def arboles(K, cuenta):
    azar, G, nuevos = np.random.default_rng(77), ronda.lee_tabla(K.A, 'arboles.bin', 6), []
    grandes = G[G[:, 5] < 32][:, :2] * .1
    suelo = np.flatnonzero(np.array([x[2] == 'suelo' for x in K.nombres])[K.I[:, 0]])
    for via, de, a, cada, (d0, d1) in ARBOLES:
        v, n, s = K.A.V[via + 'i'], 0, de + 1.
        while s < a:
            i = int(np.abs(v.s + s).argmin())
            s += cada * azar.uniform(.6, 1.4)
            if not np.isfinite(v.borde['D'][i]) or not K.A.libre[via][::-1][i]:
                continue
            for _ in range(4):
                d = azar.uniform(d0, d1)
                x, z = v.pone(np.array([i]), v.borde['D'][i] + d, 'D')
                h, t = K.pisos.rayo(np.c_[x + .003, [v.y[i] + 6], z + .004], np.array([[0, -1., 0]]))
                p = np.array([x[0], z[0]])
                todos = np.vstack([grandes, [w[:2] for w in nuevos]]) if nuevos else grandes
                if h[0] < 0 or t[0] > 16 or K.piel(suelo[h[0]]) not in ('prado', 'pasto', 'bosque', 'tierra') or np.hypot(*(todos - p).T).min() < 2.6:
                    continue
                if de != 3620 and K.fachada(v, np.array([i]))[0] < d + 2.5:   # en el 3620 lo que hay delante es el muro de los murales
                    continue
                alto = azar.uniform(9, 14) + max(0, t[0] - 7) * .7
                nuevos.append((*p, alto, alto * azar.uniform(.6, .85), azar.choice([0, 1, 3, 5, 7, 12, 13])))
                n += 1
                break
        cuenta[f'arboles {via} {de}'] = n
    # Matas entre los troncos, copiadas de las que ya hay.
    ejemplo = G[G[:, 5] > 31]
    matas = []
    for x, z, *_ in list(nuevos):
        for _ in range(2):
            a, r = azar.uniform(0, 2 * np.pi), azar.uniform(1, 2.4)
            matas.append((x + r * np.cos(a), z + r * np.sin(a), *ejemplo[azar.integers(len(ejemplo)), 3:]))
    fuera = np.ones(len(matas), bool)
    xz = np.array([m[:2] for m in matas])
    for via in 'SN':   # ninguna sobre la calzada ni el anden
        v = K.A.V[via]
        _, q, i = v.lugar(xz[:, 0], xz[:, 1])
        with np.errstate(invalid='ignore'):
            fuera &= ~(np.abs(q) < np.nan_to_num(np.where(q > 0, v.borde['D'][i], v.borde['I'][i]), nan=6) + 2.6)
    matas = np.array(matas)[fuera]
    cuenta['matas'] = len(matas)
    N = np.array(nuevos)
    N = np.c_[N[:, :2] * 10, G[cKDTree(G[:, :2] * .1).query(N[:, :2])[1], 2], N[:, 2:4] * 20, N[:, 4]]
    B = np.c_[matas[:, :2] * 10, G[cKDTree(G[:, :2] * .1).query(matas[:, :2])[1], 2], matas[:, 2:]]
    G = np.vstack([G, np.round(N).astype(G.dtype), np.round(B).astype(G.dtype)])
    ronda.deja(K.A, 'arboles.bin', G, np.ones(len(G), bool))


# Los muros que llevaban la capa mural2, un dibujo: desde, hasta, capa que muestran las fotos. Todos al lado derecho de N.
MURAL2 = [(1700, 1800, P_), (2330, 2420, T), (3190, 3245, T), (6600, 6700, C)]


def libera(K, cuenta):
    """Quita mural2 de esos muros, con la textura a su escala. La capa queda libre para el letrero."""
    v, A = K.A.V['N'], K.R['a']
    for ruta in archivos():
        mallas, toca = lee(ruta), False
        for m in mallas:
            if m['k'] != 'a' or m['t'] == 'suelo':
                continue
            w = np.flatnonzero(m['l'] == A.index('mural2'))
            if not len(w):
                continue
            s, _, i = v.lugar(m['p'][w, 0], m['p'][w, 2])
            for de, a, piel in MURAL2:
                j = (s > de) & (s < a)
                largo, alto = (16, 8) if piel == T else (4, 4)
                m['l'], m['uv'] = m['l'].copy(), m['uv'].copy()
                m['l'][w[j]] = A.index(piel)
                m['uv'][w[j]] = np.c_[(a - s[j]) / largo, 2 - (m['p'][w[j], 1] - v.y[i[j]]) / alto]
                cuenta['mural2'] += int(j.sum())
            m['l'][m['l'] == A.index('mural2')] = A.index(C)
            toca = True
        if toca:
            guarda(ruta, mallas)


def encala(R):
    """mural2 pasa a ser la pintura del letrero: arriba blanco escurrido, abajo gris oscuro, los dos sobre el concreto."""
    paginas = {}
    luz = recorte(paginas, R.index(C)).mean(2)
    luz = (luz - luz.mean()) / luz.std()
    g = np.random.default_rng(8)
    chorro = gaussian_filter(np.repeat(g.normal(size=(1, 1024)), 512, 0), (0, 3), mode='wrap')
    chorro = np.clip(chorro / chorro.std() - .6, 0, None) * np.clip(1 - np.linspace(0, 1, 512)[:, None] / np.abs(gaussian_filter(g.normal(size=1024), 9, mode='wrap') * 14 + .55).clip(.1, 1.2), 0, 1)
    blanco = np.array([226, 223, 210]) + (luz[:512] * 9 - chorro * 46)[..., None]
    negro = np.array([88, 85, 78]) + (luz[512:] * 5 + chorro * 7)[..., None]
    recorte(paginas, R.index('mural2'), np.vstack([blanco, negro]))
    for hoja, im in paginas.items():
        if hoja == R.index('mural2') // 16:
            im.save(PISTA / f'a{hoja}.webp', quality=88, method=5)


# Caras viejas que se ven por detras: capa, tipo, x, z y radio. Se les pone la otra cara.
REVERSOS = [(C, 'medio', 69, -2823, 6)]


def reversos(K, cuenta):
    Z, hecho = Piezas(K.R), np.zeros(len(K.f), bool)
    tipos = np.array([k[2] for k in K.nombres])[K.I[:, 0]]
    cerca = lambda t: np.flatnonzero(tipos == t)
    for piel, tipo, x, z, radio in REVERSOS:
        k = cerca(tipo)
        k = k[np.hypot(K.cen[k, 0] - x, K.cen[k, 2] - z) < radio]
        hecho[k[[K.piel(j) == piel for j in k]]] = True
    # El borde del terreno que asoma detras del muro de piedra de S 11770 a 11816.
    v, k = K.A.V['S'], cerca('suelo')
    s, q, i = v.lugar(K.cen[k, 0], K.cen[k, 2])
    with np.errstate(invalid='ignore'):
        d = -q - v.borde['I'][i]
        hecho[k[(s > 11770) & (s < 11816) & (d > .5) & (d < 4)]] = True
    for j in np.flatnonzero(hecho):
        p = K.p[K.f[j]]
        n = np.cross(p[1] - p[0], p[2] - p[0])
        piel = K.piel(j)
        ancho = np.hypot(p[:, 0] - p[0, 0], p[:, 2] - p[0, 2]) / 4 + 2
        Z.cara([*p, p[2]], np.c_[ancho, 2 - (p[:, 1] - p[:, 1].min()) / 4][[0, 1, 2, 2]], -n, piel, 'medio')
    cuenta['reversos'] = int(hecho.sum())
    for ruta in archivos():
        if ruta.stem in Z.mallas():
            guarda(ruta, une(lee(ruta), Z.mallas()[ruta.stem]))


def calle(vias, corte):
    K = frentes.Calle(vias, corte)
    for via in 'SN':
        K.A.V[via + 'i'], K.A.libre[via + 'i'] = Espejo(K.A.V[via]), K.A.libre[via][::-1]
    return K


if __name__ == '__main__':
    K, cuenta = calle(*sys.argv[1:3]), collections.Counter()
    libera(K, cuenta)
    encala(K.R['a'])
    frentes.TABLA = [(via + 'i', -a, -de, que, d, alto, dict(x, tramo=(de, a))) for via, de, a, que, d, alto, x in TABLA]
    frentes.principal(*sys.argv[1:3], K)
    K = calle(*sys.argv[1:3])
    arboles(K, cuenta)
    reversos(K, cuenta)
    print(dict(cuenta))
